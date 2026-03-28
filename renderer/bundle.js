(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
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
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
  var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
  var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

  // node_modules/@uppy/utils/lib/hasProperty.js
  function hasProperty(object, key) {
    return Object.hasOwn(object, key);
  }
  var init_hasProperty = __esm({
    "node_modules/@uppy/utils/lib/hasProperty.js"() {
    }
  });

  // node_modules/@uppy/utils/lib/NetworkError.js
  var NetworkError, NetworkError_default;
  var init_NetworkError = __esm({
    "node_modules/@uppy/utils/lib/NetworkError.js"() {
      NetworkError = class extends Error {
        constructor(error, xhr = null) {
          super(`This looks like a network error, the endpoint might be blocked by an internet provider or a firewall.`);
          __publicField(this, "cause");
          __publicField(this, "isNetworkError");
          __publicField(this, "request");
          this.cause = error;
          this.isNetworkError = true;
          this.request = xhr;
        }
      };
      NetworkError_default = NetworkError;
    }
  });

  // node_modules/@uppy/utils/lib/fileFilters.js
  function filterFilesToUpload(files) {
    return files.filter((file) => !hasError(file) && !isCompleted(file));
  }
  function filterFilesToEmitUploadStarted(files) {
    return files.filter((file) => !file.progress?.uploadStarted || !file.isRestored);
  }
  var hasError, isCompleted;
  var init_fileFilters = __esm({
    "node_modules/@uppy/utils/lib/fileFilters.js"() {
      hasError = (file) => "error" in file && !!file.error;
      isCompleted = (file) => file.progress.uploadComplete;
    }
  });

  // node_modules/@uppy/utils/lib/getFileNameAndExtension.js
  function getFileNameAndExtension(fullFileName) {
    const lastDot = fullFileName.lastIndexOf(".");
    if (lastDot === -1 || lastDot === fullFileName.length - 1) {
      return {
        name: fullFileName,
        extension: void 0
      };
    }
    return {
      name: fullFileName.slice(0, lastDot),
      extension: fullFileName.slice(lastDot + 1)
    };
  }
  var init_getFileNameAndExtension = __esm({
    "node_modules/@uppy/utils/lib/getFileNameAndExtension.js"() {
    }
  });

  // node_modules/@uppy/utils/lib/mimeTypes.js
  var mimeTypes_default;
  var init_mimeTypes = __esm({
    "node_modules/@uppy/utils/lib/mimeTypes.js"() {
      mimeTypes_default = {
        __proto__: null,
        md: "text/markdown",
        markdown: "text/markdown",
        mp4: "video/mp4",
        mp3: "audio/mp3",
        svg: "image/svg+xml",
        jpg: "image/jpeg",
        png: "image/png",
        webp: "image/webp",
        gif: "image/gif",
        heic: "image/heic",
        heif: "image/heif",
        yaml: "text/yaml",
        yml: "text/yaml",
        csv: "text/csv",
        tsv: "text/tab-separated-values",
        tab: "text/tab-separated-values",
        avi: "video/x-msvideo",
        mks: "video/x-matroska",
        mkv: "video/x-matroska",
        mov: "video/quicktime",
        dicom: "application/dicom",
        doc: "application/msword",
        msg: "application/vnd.ms-outlook",
        docm: "application/vnd.ms-word.document.macroenabled.12",
        docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        dot: "application/msword",
        dotm: "application/vnd.ms-word.template.macroenabled.12",
        dotx: "application/vnd.openxmlformats-officedocument.wordprocessingml.template",
        xla: "application/vnd.ms-excel",
        xlam: "application/vnd.ms-excel.addin.macroenabled.12",
        xlc: "application/vnd.ms-excel",
        xlf: "application/x-xliff+xml",
        xlm: "application/vnd.ms-excel",
        xls: "application/vnd.ms-excel",
        xlsb: "application/vnd.ms-excel.sheet.binary.macroenabled.12",
        xlsm: "application/vnd.ms-excel.sheet.macroenabled.12",
        xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        xlt: "application/vnd.ms-excel",
        xltm: "application/vnd.ms-excel.template.macroenabled.12",
        xltx: "application/vnd.openxmlformats-officedocument.spreadsheetml.template",
        xlw: "application/vnd.ms-excel",
        txt: "text/plain",
        text: "text/plain",
        conf: "text/plain",
        log: "text/plain",
        pdf: "application/pdf",
        zip: "application/zip",
        "7z": "application/x-7z-compressed",
        rar: "application/x-rar-compressed",
        tar: "application/x-tar",
        gz: "application/gzip",
        dmg: "application/x-apple-diskimage"
      };
    }
  });

  // node_modules/@uppy/utils/lib/getFileType.js
  function getFileType(file) {
    if (file.type)
      return file.type;
    const fileExtension = file.name ? getFileNameAndExtension(file.name).extension?.toLowerCase() : null;
    if (fileExtension && fileExtension in mimeTypes_default) {
      return mimeTypes_default[fileExtension];
    }
    return "application/octet-stream";
  }
  var init_getFileType = __esm({
    "node_modules/@uppy/utils/lib/getFileType.js"() {
      init_getFileNameAndExtension();
      init_mimeTypes();
    }
  });

  // node_modules/@uppy/utils/lib/generateFileID.js
  function encodeCharacter(character) {
    return character.charCodeAt(0).toString(32);
  }
  function encodeFilename(name) {
    let suffix = "";
    return name.replace(/[^A-Z0-9]/gi, (character) => {
      suffix += `-${encodeCharacter(character)}`;
      return "/";
    }) + suffix;
  }
  function generateFileID(file, instanceId) {
    let id = instanceId || "uppy";
    if (typeof file.name === "string") {
      id += `-${encodeFilename(file.name.toLowerCase())}`;
    }
    if (file.type !== void 0) {
      id += `-${file.type}`;
    }
    if (file.meta && typeof file.meta.relativePath === "string") {
      id += `-${encodeFilename(file.meta.relativePath.toLowerCase())}`;
    }
    if (file.data?.size !== void 0) {
      id += `-${file.data.size}`;
    }
    if (file.data.lastModified !== void 0) {
      id += `-${file.data.lastModified}`;
    }
    return id;
  }
  function hasFileStableId(file) {
    if (!file.isRemote || !file.remote)
      return false;
    const stableIdProviders = /* @__PURE__ */ new Set([
      "box",
      "dropbox",
      "drive",
      "facebook",
      "unsplash"
    ]);
    return stableIdProviders.has(file.remote.provider);
  }
  function getSafeFileId(file, instanceId) {
    if (hasFileStableId(file))
      return file.id;
    const fileType = getFileType(file);
    return generateFileID({
      ...file,
      type: fileType
    }, instanceId);
  }
  var init_generateFileID = __esm({
    "node_modules/@uppy/utils/lib/generateFileID.js"() {
      init_getFileType();
    }
  });

  // node_modules/@uppy/utils/lib/getAllowedMetaFields.js
  function getAllowedMetaFields(fields, meta) {
    if (fields === true) {
      return Object.keys(meta);
    }
    if (Array.isArray(fields)) {
      return fields;
    }
    return [];
  }
  var init_getAllowedMetaFields = __esm({
    "node_modules/@uppy/utils/lib/getAllowedMetaFields.js"() {
    }
  });

  // node_modules/@uppy/utils/lib/getTimeStamp.js
  function pad(number) {
    return number < 10 ? `0${number}` : number.toString();
  }
  function getTimeStamp() {
    const date = /* @__PURE__ */ new Date();
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());
    const seconds = pad(date.getSeconds());
    return `${hours}:${minutes}:${seconds}`;
  }
  var init_getTimeStamp = __esm({
    "node_modules/@uppy/utils/lib/getTimeStamp.js"() {
    }
  });

  // node_modules/@uppy/utils/lib/isNetworkError.js
  function isNetworkError(xhr) {
    if (!xhr)
      return false;
    return xhr.readyState === 4 && xhr.status === 0;
  }
  var isNetworkError_default;
  var init_isNetworkError = __esm({
    "node_modules/@uppy/utils/lib/isNetworkError.js"() {
      isNetworkError_default = isNetworkError;
    }
  });

  // node_modules/@uppy/utils/lib/RateLimitedQueue.js
  function createCancelError(cause) {
    return new Error("Cancelled", { cause });
  }
  function abortOn(signal) {
    if (signal != null) {
      const abortPromise = () => this.abort(signal.reason);
      signal.addEventListener("abort", abortPromise, { once: true });
      const removeAbortListener = () => {
        signal.removeEventListener("abort", abortPromise);
      };
      this.then?.(removeAbortListener, removeAbortListener);
    }
    return this;
  }
  var _activeRequests, _queuedHandlers, _paused, _pauseTimer, _downLimit, _upperLimit, _rateLimitingTimer, _RateLimitedQueue_instances, call_fn, queueNext_fn, next_fn, queue_fn, dequeue_fn, _resume, _increaseLimit, RateLimitedQueue;
  var init_RateLimitedQueue = __esm({
    "node_modules/@uppy/utils/lib/RateLimitedQueue.js"() {
      RateLimitedQueue = class {
        constructor(limit) {
          __privateAdd(this, _RateLimitedQueue_instances);
          __privateAdd(this, _activeRequests, 0);
          __privateAdd(this, _queuedHandlers, []);
          __privateAdd(this, _paused, false);
          __privateAdd(this, _pauseTimer);
          __privateAdd(this, _downLimit, 1);
          __privateAdd(this, _upperLimit);
          __privateAdd(this, _rateLimitingTimer);
          __publicField(this, "limit");
          __privateAdd(this, _resume, () => this.resume());
          __privateAdd(this, _increaseLimit, () => {
            if (__privateGet(this, _paused)) {
              __privateSet(this, _rateLimitingTimer, setTimeout(__privateGet(this, _increaseLimit), 0));
              return;
            }
            __privateSet(this, _downLimit, this.limit);
            this.limit = Math.ceil((__privateGet(this, _upperLimit) + __privateGet(this, _downLimit)) / 2);
            for (let i = __privateGet(this, _downLimit); i <= this.limit; i++) {
              __privateMethod(this, _RateLimitedQueue_instances, queueNext_fn).call(this);
            }
            if (__privateGet(this, _upperLimit) - __privateGet(this, _downLimit) > 3) {
              __privateSet(this, _rateLimitingTimer, setTimeout(__privateGet(this, _increaseLimit), 2e3));
            } else {
              __privateSet(this, _downLimit, Math.floor(__privateGet(this, _downLimit) / 2));
            }
          });
          if (typeof limit !== "number" || limit === 0) {
            this.limit = Infinity;
          } else {
            this.limit = limit;
          }
        }
        run(fn, queueOptions) {
          if (!__privateGet(this, _paused) && __privateGet(this, _activeRequests) < this.limit) {
            return __privateMethod(this, _RateLimitedQueue_instances, call_fn).call(this, fn);
          }
          return __privateMethod(this, _RateLimitedQueue_instances, queue_fn).call(this, fn, queueOptions);
        }
        wrapSyncFunction(fn, queueOptions) {
          return (...args) => {
            const queuedRequest = this.run(() => {
              fn(...args);
              queueMicrotask(() => queuedRequest.done());
              return () => {
              };
            }, queueOptions);
            return {
              abortOn,
              abort() {
                queuedRequest.abort();
              }
            };
          };
        }
        wrapPromiseFunction(fn, queueOptions) {
          return (...args) => {
            let queuedRequest;
            const outerPromise = new Promise((resolve, reject) => {
              queuedRequest = this.run(() => {
                let cancelError;
                let innerPromise;
                try {
                  innerPromise = Promise.resolve(fn(...args));
                } catch (err) {
                  innerPromise = Promise.reject(err);
                }
                innerPromise.then((result) => {
                  if (cancelError) {
                    reject(cancelError);
                  } else {
                    queuedRequest.done();
                    resolve(result);
                  }
                }, (err) => {
                  if (cancelError) {
                    reject(cancelError);
                  } else {
                    queuedRequest.done();
                    reject(err);
                  }
                });
                return (cause) => {
                  cancelError = createCancelError(cause);
                };
              }, queueOptions);
            });
            outerPromise.abort = (cause) => {
              queuedRequest.abort(cause);
            };
            outerPromise.abortOn = abortOn;
            return outerPromise;
          };
        }
        resume() {
          __privateSet(this, _paused, false);
          clearTimeout(__privateGet(this, _pauseTimer));
          for (let i = 0; i < this.limit; i++) {
            __privateMethod(this, _RateLimitedQueue_instances, queueNext_fn).call(this);
          }
        }
        /**
         * Freezes the queue for a while or indefinitely.
         *
         * @param {number | null } [duration] Duration for the pause to happen, in milliseconds.
         *                                    If omitted, the queue won't resume automatically.
         */
        pause(duration = null) {
          __privateSet(this, _paused, true);
          clearTimeout(__privateGet(this, _pauseTimer));
          if (duration != null) {
            __privateSet(this, _pauseTimer, setTimeout(__privateGet(this, _resume), duration));
          }
        }
        /**
         * Pauses the queue for a duration, and lower the limit of concurrent requests
         * when the queue resumes. When the queue resumes, it tries to progressively
         * increase the limit in `this.#increaseLimit` until another call is made to
         * `this.rateLimit`.
         * Call this function when using the RateLimitedQueue for network requests and
         * the remote server responds with 429 HTTP code.
         *
         * @param {number} duration in milliseconds.
         */
        rateLimit(duration) {
          clearTimeout(__privateGet(this, _rateLimitingTimer));
          this.pause(duration);
          if (this.limit > 1 && Number.isFinite(this.limit)) {
            __privateSet(this, _upperLimit, this.limit - 1);
            this.limit = __privateGet(this, _downLimit);
            __privateSet(this, _rateLimitingTimer, setTimeout(__privateGet(this, _increaseLimit), duration));
          }
        }
        get isPaused() {
          return __privateGet(this, _paused);
        }
      };
      _activeRequests = new WeakMap();
      _queuedHandlers = new WeakMap();
      _paused = new WeakMap();
      _pauseTimer = new WeakMap();
      _downLimit = new WeakMap();
      _upperLimit = new WeakMap();
      _rateLimitingTimer = new WeakMap();
      _RateLimitedQueue_instances = new WeakSet();
      call_fn = function(fn) {
        __privateSet(this, _activeRequests, __privateGet(this, _activeRequests) + 1);
        let done = false;
        let cancelActive;
        try {
          cancelActive = fn();
        } catch (err) {
          __privateSet(this, _activeRequests, __privateGet(this, _activeRequests) - 1);
          throw err;
        }
        return {
          abort: (cause) => {
            if (done)
              return;
            done = true;
            __privateSet(this, _activeRequests, __privateGet(this, _activeRequests) - 1);
            cancelActive?.(cause);
            __privateMethod(this, _RateLimitedQueue_instances, queueNext_fn).call(this);
          },
          done: () => {
            if (done)
              return;
            done = true;
            __privateSet(this, _activeRequests, __privateGet(this, _activeRequests) - 1);
            __privateMethod(this, _RateLimitedQueue_instances, queueNext_fn).call(this);
          }
        };
      };
      queueNext_fn = function() {
        queueMicrotask(() => __privateMethod(this, _RateLimitedQueue_instances, next_fn).call(this));
      };
      next_fn = function() {
        if (__privateGet(this, _paused) || __privateGet(this, _activeRequests) >= this.limit) {
          return;
        }
        if (__privateGet(this, _queuedHandlers).length === 0) {
          return;
        }
        const next = __privateGet(this, _queuedHandlers).shift();
        if (next == null) {
          throw new Error("Invariant violation: next is null");
        }
        const handler = __privateMethod(this, _RateLimitedQueue_instances, call_fn).call(this, next.fn);
        next.abort = handler.abort;
        next.done = handler.done;
      };
      queue_fn = function(fn, options) {
        const handler = {
          fn,
          priority: options?.priority || 0,
          abort: () => {
            __privateMethod(this, _RateLimitedQueue_instances, dequeue_fn).call(this, handler);
          },
          done: () => {
            throw new Error("Cannot mark a queued request as done: this indicates a bug");
          }
        };
        const index = __privateGet(this, _queuedHandlers).findIndex((other) => {
          return handler.priority > other.priority;
        });
        if (index === -1) {
          __privateGet(this, _queuedHandlers).push(handler);
        } else {
          __privateGet(this, _queuedHandlers).splice(index, 0, handler);
        }
        return handler;
      };
      dequeue_fn = function(handler) {
        const index = __privateGet(this, _queuedHandlers).indexOf(handler);
        if (index !== -1) {
          __privateGet(this, _queuedHandlers).splice(index, 1);
        }
      };
      _resume = new WeakMap();
      _increaseLimit = new WeakMap();
    }
  });

  // node_modules/@uppy/utils/lib/Translator.js
  function insertReplacement(source, rx, replacement) {
    const newParts = [];
    source.forEach((chunk) => {
      if (typeof chunk !== "string") {
        return newParts.push(chunk);
      }
      return rx[Symbol.split](chunk).forEach((raw, i, list) => {
        if (raw !== "") {
          newParts.push(raw);
        }
        if (i < list.length - 1) {
          newParts.push(replacement);
        }
      });
    });
    return newParts;
  }
  function interpolate(phrase, options) {
    const dollarRegex = /\$/g;
    const dollarBillsYall = "$$$$";
    let interpolated = [phrase];
    if (options == null)
      return interpolated;
    for (const arg of Object.keys(options)) {
      if (arg !== "_") {
        let replacement = options[arg];
        if (typeof replacement === "string") {
          replacement = dollarRegex[Symbol.replace](replacement, dollarBillsYall);
        }
        interpolated = insertReplacement(interpolated, new RegExp(`%\\{${arg}\\}`, "g"), replacement);
      }
    }
    return interpolated;
  }
  var defaultOnMissingKey, _onMissingKey, _Translator_instances, apply_fn, Translator;
  var init_Translator = __esm({
    "node_modules/@uppy/utils/lib/Translator.js"() {
      defaultOnMissingKey = (key) => {
        throw new Error(`missing string: ${key}`);
      };
      Translator = class {
        constructor(locales, { onMissingKey = defaultOnMissingKey } = {}) {
          __privateAdd(this, _Translator_instances);
          __publicField(this, "locale");
          __privateAdd(this, _onMissingKey);
          this.locale = {
            strings: {},
            pluralize(n) {
              if (n === 1) {
                return 0;
              }
              return 1;
            }
          };
          if (Array.isArray(locales)) {
            locales.forEach(__privateMethod(this, _Translator_instances, apply_fn), this);
          } else {
            __privateMethod(this, _Translator_instances, apply_fn).call(this, locales);
          }
          __privateSet(this, _onMissingKey, onMissingKey);
        }
        /**
         * Public translate method
         *
         * @param key
         * @param options with values that will be used later to replace placeholders in string
         * @returns string translated (and interpolated)
         */
        translate(key, options) {
          return this.translateArray(key, options).join("");
        }
        /**
         * Get a translation and return the translated and interpolated parts as an array.
         *
         * @returns The translated and interpolated parts, in order.
         */
        translateArray(key, options) {
          let string = this.locale.strings[key];
          if (string == null) {
            __privateGet(this, _onMissingKey).call(this, key);
            string = key;
          }
          const hasPluralForms = typeof string === "object";
          if (hasPluralForms) {
            if (options && typeof options.smart_count !== "undefined") {
              const plural = this.locale.pluralize(options.smart_count);
              return interpolate(string[plural], options);
            }
            throw new Error("Attempted to use a string with plural forms, but no value was given for %{smart_count}");
          }
          if (typeof string !== "string") {
            throw new Error(`string was not a string`);
          }
          return interpolate(string, options);
        }
      };
      _onMissingKey = new WeakMap();
      _Translator_instances = new WeakSet();
      apply_fn = function(locale) {
        if (!locale?.strings) {
          return;
        }
        const prevLocale = this.locale;
        Object.assign(this.locale, {
          strings: { ...prevLocale.strings, ...locale.strings },
          pluralize: locale.pluralize || prevLocale.pluralize
        });
      };
    }
  });

  // node_modules/@uppy/utils/lib/index.js
  var init_lib = __esm({
    "node_modules/@uppy/utils/lib/index.js"() {
      init_fileFilters();
      init_generateFileID();
      init_getAllowedMetaFields();
      init_getFileNameAndExtension();
      init_getFileType();
      init_getTimeStamp();
      init_hasProperty();
      init_isNetworkError();
      init_NetworkError();
      init_RateLimitedQueue();
      init_Translator();
    }
  });

  // node_modules/@uppy/core/lib/BasePlugin.js
  var BasePlugin;
  var init_BasePlugin = __esm({
    "node_modules/@uppy/core/lib/BasePlugin.js"() {
      init_lib();
      BasePlugin = class {
        constructor(uppy, opts) {
          __publicField(this, "uppy");
          __publicField(this, "opts");
          __publicField(this, "id");
          __publicField(this, "defaultLocale");
          __publicField(this, "i18n");
          __publicField(this, "i18nArray");
          __publicField(this, "type");
          __publicField(this, "VERSION");
          this.uppy = uppy;
          this.opts = opts ?? {};
        }
        getPluginState() {
          const { plugins } = this.uppy.getState();
          return plugins?.[this.id] || {};
        }
        setPluginState(update) {
          const { plugins } = this.uppy.getState();
          this.uppy.setState({
            plugins: {
              ...plugins,
              [this.id]: {
                ...plugins[this.id],
                ...update
              }
            }
          });
        }
        setOptions(newOpts) {
          this.opts = { ...this.opts, ...newOpts };
          this.setPluginState(void 0);
          this.i18nInit();
        }
        i18nInit() {
          const translator = new Translator([
            this.defaultLocale,
            this.uppy.locale,
            this.opts.locale
          ]);
          this.i18n = translator.translate.bind(translator);
          this.i18nArray = translator.translateArray.bind(translator);
          this.setPluginState(void 0);
        }
        /**
         * Extendable methods
         * ==================
         * These methods are here to serve as an overview of the extendable methods as well as
         * making them not conditional in use, such as `if (this.afterUpdate)`.
         */
        addTarget(plugin) {
          throw new Error("Extend the addTarget method to add your plugin to another plugin's target");
        }
        install() {
        }
        uninstall() {
        }
        update(state) {
        }
        // Called after every state update, after everything's mounted. Debounced.
        afterUpdate() {
        }
      };
    }
  });

  // node_modules/@uppy/core/lib/EventManager.js
  var _uppy, _events, EventManager;
  var init_EventManager = __esm({
    "node_modules/@uppy/core/lib/EventManager.js"() {
      EventManager = class {
        constructor(uppy) {
          __privateAdd(this, _uppy);
          __privateAdd(this, _events, []);
          __privateSet(this, _uppy, uppy);
        }
        on(event, fn) {
          __privateGet(this, _events).push([event, fn]);
          return __privateGet(this, _uppy).on(event, fn);
        }
        remove() {
          for (const [event, fn] of __privateGet(this, _events).splice(0)) {
            __privateGet(this, _uppy).off(event, fn);
          }
        }
        onFilePause(fileID, cb) {
          this.on("upload-pause", (file, isPaused) => {
            if (fileID === file?.id) {
              cb(isPaused);
            }
          });
        }
        onFileRemove(fileID, cb) {
          this.on("file-removed", (file) => {
            if (fileID === file.id)
              cb(file.id);
          });
        }
        onPause(fileID, cb) {
          this.on("upload-pause", (file, isPaused) => {
            if (fileID === file?.id) {
              cb(isPaused);
            }
          });
        }
        onRetry(fileID, cb) {
          this.on("upload-retry", (file) => {
            if (fileID === file?.id) {
              cb();
            }
          });
        }
        onRetryAll(fileID, cb) {
          this.on("retry-all", () => {
            if (!__privateGet(this, _uppy).getFile(fileID))
              return;
            cb();
          });
        }
        onPauseAll(fileID, cb) {
          this.on("pause-all", () => {
            if (!__privateGet(this, _uppy).getFile(fileID))
              return;
            cb();
          });
        }
        onCancelAll(fileID, eventHandler) {
          this.on("cancel-all", (...args) => {
            if (!__privateGet(this, _uppy).getFile(fileID))
              return;
            eventHandler(...args);
          });
        }
        onResumeAll(fileID, cb) {
          this.on("resume-all", () => {
            if (!__privateGet(this, _uppy).getFile(fileID))
              return;
            cb();
          });
        }
      };
      _uppy = new WeakMap();
      _events = new WeakMap();
    }
  });

  // node_modules/@uppy/core/lib/loggers.js
  var justErrorsLogger, debugLogger;
  var init_loggers = __esm({
    "node_modules/@uppy/core/lib/loggers.js"() {
      init_lib();
      justErrorsLogger = {
        debug: () => {
        },
        warn: () => {
        },
        error: (...args) => console.error(`[Uppy] [${getTimeStamp()}]`, ...args)
      };
      debugLogger = {
        debug: (...args) => console.debug(`[Uppy] [${getTimeStamp()}]`, ...args),
        warn: (...args) => console.warn(`[Uppy] [${getTimeStamp()}]`, ...args),
        error: (...args) => console.error(`[Uppy] [${getTimeStamp()}]`, ...args)
      };
    }
  });

  // node_modules/@transloadit/prettier-bytes/dist/prettierBytes.js
  var require_prettierBytes = __commonJS({
    "node_modules/@transloadit/prettier-bytes/dist/prettierBytes.js"(exports, module) {
      "use strict";
      module.exports = function prettierBytes2(input) {
        if (typeof input !== "number" || Number.isNaN(input)) {
          throw new TypeError(`Expected a number, got ${typeof input}`);
        }
        const neg = input < 0;
        let num = Math.abs(input);
        if (neg) {
          num = -num;
        }
        if (num === 0) {
          return "0 B";
        }
        const units = ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
        const exponent = Math.min(Math.floor(Math.log(num) / Math.log(1024)), units.length - 1);
        const value = Number(num / 1024 ** exponent);
        const unit = units[exponent];
        return `${value >= 10 || value % 1 === 0 ? Math.round(value) : value.toFixed(1)} ${unit}`;
      };
    }
  });

  // node_modules/wildcard/index.js
  var require_wildcard = __commonJS({
    "node_modules/wildcard/index.js"(exports, module) {
      "use strict";
      function WildcardMatcher(text, separator) {
        this.text = text = text || "";
        this.hasWild = ~text.indexOf("*");
        this.separator = separator;
        this.parts = text.split(separator);
      }
      WildcardMatcher.prototype.match = function(input) {
        var matches = true;
        var parts = this.parts;
        var ii;
        var partsCount = parts.length;
        var testParts;
        if (typeof input == "string" || input instanceof String) {
          if (!this.hasWild && this.text != input) {
            matches = false;
          } else {
            testParts = (input || "").split(this.separator);
            for (ii = 0; matches && ii < partsCount; ii++) {
              if (parts[ii] === "*") {
                continue;
              } else if (ii < testParts.length) {
                matches = parts[ii] === testParts[ii];
              } else {
                matches = false;
              }
            }
            matches = matches && testParts;
          }
        } else if (typeof input.splice == "function") {
          matches = [];
          for (ii = input.length; ii--; ) {
            if (this.match(input[ii])) {
              matches[matches.length] = input[ii];
            }
          }
        } else if (typeof input == "object") {
          matches = {};
          for (var key in input) {
            if (this.match(key)) {
              matches[key] = input[key];
            }
          }
        }
        return matches;
      };
      module.exports = function(text, test, separator) {
        var matcher = new WildcardMatcher(text, separator || /[\/\.]/);
        if (typeof test != "undefined") {
          return matcher.match(test);
        }
        return matcher;
      };
    }
  });

  // node_modules/mime-match/index.js
  var require_mime_match = __commonJS({
    "node_modules/mime-match/index.js"(exports, module) {
      var wildcard = require_wildcard();
      var reMimePartSplit = /[\/\+\.]/;
      module.exports = function(target, pattern) {
        function test(pattern2) {
          var result = wildcard(pattern2, target, reMimePartSplit);
          return result && result.length >= 2;
        }
        return pattern ? test(pattern.split(";")[0]) : test;
      };
    }
  });

  // node_modules/@uppy/core/lib/Restricter.js
  var import_prettier_bytes, import_mime_match, defaultOptions, RestrictionError, Restricter;
  var init_Restricter = __esm({
    "node_modules/@uppy/core/lib/Restricter.js"() {
      import_prettier_bytes = __toESM(require_prettierBytes(), 1);
      import_mime_match = __toESM(require_mime_match(), 1);
      defaultOptions = {
        maxFileSize: null,
        minFileSize: null,
        maxTotalFileSize: null,
        maxNumberOfFiles: null,
        minNumberOfFiles: null,
        allowedFileTypes: null,
        requiredMetaFields: []
      };
      RestrictionError = class extends Error {
        constructor(message, opts) {
          super(message);
          __publicField(this, "isUserFacing");
          __publicField(this, "file");
          __publicField(this, "isRestriction", true);
          this.isUserFacing = opts?.isUserFacing ?? true;
          if (opts?.file) {
            this.file = opts.file;
          }
        }
      };
      Restricter = class {
        constructor(getOpts, getI18n) {
          __publicField(this, "getI18n");
          __publicField(this, "getOpts");
          this.getI18n = getI18n;
          this.getOpts = () => {
            const opts = getOpts();
            if (opts.restrictions?.allowedFileTypes != null && !Array.isArray(opts.restrictions.allowedFileTypes)) {
              throw new TypeError("`restrictions.allowedFileTypes` must be an array");
            }
            return opts;
          };
        }
        // Because these operations are slow, we cannot run them for every file (if we are adding multiple files)
        validateAggregateRestrictions(existingFiles, addingFiles) {
          const { maxTotalFileSize, maxNumberOfFiles } = this.getOpts().restrictions;
          if (maxNumberOfFiles) {
            const nonGhostFiles = existingFiles.filter((f) => !f.isGhost);
            if (nonGhostFiles.length + addingFiles.length > maxNumberOfFiles) {
              throw new RestrictionError(`${this.getI18n()("youCanOnlyUploadX", {
                smart_count: maxNumberOfFiles
              })}`);
            }
          }
          if (maxTotalFileSize) {
            const totalFilesSize = [...existingFiles, ...addingFiles].reduce((total, f) => total + (f.size ?? 0), 0);
            if (totalFilesSize > maxTotalFileSize) {
              throw new RestrictionError(this.getI18n()("aggregateExceedsSize", {
                sizeAllowed: (0, import_prettier_bytes.default)(maxTotalFileSize),
                size: (0, import_prettier_bytes.default)(totalFilesSize)
              }));
            }
          }
        }
        validateSingleFile(file) {
          const { maxFileSize, minFileSize, allowedFileTypes } = this.getOpts().restrictions;
          if (allowedFileTypes) {
            const isCorrectFileType = allowedFileTypes.some((type) => {
              if (type.includes("/")) {
                if (!file.type)
                  return false;
                return (0, import_mime_match.default)(file.type.replace(/;.*?$/, ""), type);
              }
              if (type[0] === "." && file.extension) {
                return file.extension.toLowerCase() === type.slice(1).toLowerCase();
              }
              return false;
            });
            if (!isCorrectFileType) {
              const allowedFileTypesString = allowedFileTypes.join(", ");
              throw new RestrictionError(this.getI18n()("youCanOnlyUploadFileTypes", {
                types: allowedFileTypesString
              }), { file });
            }
          }
          if (maxFileSize && file.size != null && file.size > maxFileSize) {
            throw new RestrictionError(this.getI18n()("exceedsSize", {
              size: (0, import_prettier_bytes.default)(maxFileSize),
              file: file.name ?? this.getI18n()("unnamed")
            }), { file });
          }
          if (minFileSize && file.size != null && file.size < minFileSize) {
            throw new RestrictionError(this.getI18n()("inferiorSize", {
              size: (0, import_prettier_bytes.default)(minFileSize)
            }), { file });
          }
        }
        validate(existingFiles, addingFiles) {
          addingFiles.forEach((addingFile) => {
            this.validateSingleFile(addingFile);
          });
          this.validateAggregateRestrictions(existingFiles, addingFiles);
        }
        validateMinNumberOfFiles(files) {
          const { minNumberOfFiles } = this.getOpts().restrictions;
          if (minNumberOfFiles && Object.keys(files).length < minNumberOfFiles) {
            throw new RestrictionError(this.getI18n()("youHaveToAtLeastSelectX", {
              smart_count: minNumberOfFiles
            }));
          }
        }
        getMissingRequiredMetaFields(file) {
          const error = new RestrictionError(this.getI18n()("missingRequiredMetaFieldOnFile", {
            fileName: file.name ?? this.getI18n()("unnamed")
          }));
          const { requiredMetaFields } = this.getOpts().restrictions;
          const missingFields = [];
          for (const field of requiredMetaFields) {
            if (!Object.hasOwn(file.meta, field) || file.meta[field] === "") {
              missingFields.push(field);
            }
          }
          return { missingFields, error };
        }
      };
    }
  });

  // node_modules/@uppy/store-default/package.json
  var package_default;
  var init_package = __esm({
    "node_modules/@uppy/store-default/package.json"() {
      package_default = {
        name: "@uppy/store-default",
        description: "The default simple object-based store for Uppy.",
        version: "5.0.0",
        license: "MIT",
        main: "lib/index.js",
        type: "module",
        sideEffects: false,
        scripts: {
          build: "tsc --build tsconfig.build.json",
          typecheck: "tsc --build",
          test: "vitest run --environment=jsdom --silent='passed-only'"
        },
        keywords: [
          "file uploader",
          "uppy",
          "uppy-store"
        ],
        homepage: "https://uppy.io",
        bugs: {
          url: "https://github.com/transloadit/uppy/issues"
        },
        devDependencies: {
          jsdom: "^26.1.0",
          typescript: "^5.8.3",
          vitest: "^3.2.4"
        },
        repository: {
          type: "git",
          url: "git+https://github.com/transloadit/uppy.git"
        },
        exports: {
          ".": "./lib/index.js",
          "./package.json": "./package.json"
        },
        files: [
          "src",
          "lib",
          "dist",
          "CHANGELOG.md"
        ]
      };
    }
  });

  // node_modules/@uppy/store-default/lib/index.js
  var _callbacks, _DefaultStore_instances, publish_fn, DefaultStore, lib_default;
  var init_lib2 = __esm({
    "node_modules/@uppy/store-default/lib/index.js"() {
      init_package();
      DefaultStore = class {
        constructor() {
          __privateAdd(this, _DefaultStore_instances);
          __publicField(this, "state", {});
          __privateAdd(this, _callbacks, /* @__PURE__ */ new Set());
        }
        getState() {
          return this.state;
        }
        setState(patch) {
          const prevState = { ...this.state };
          const nextState = { ...this.state, ...patch };
          this.state = nextState;
          __privateMethod(this, _DefaultStore_instances, publish_fn).call(this, prevState, nextState, patch);
        }
        subscribe(listener) {
          __privateGet(this, _callbacks).add(listener);
          return () => {
            __privateGet(this, _callbacks).delete(listener);
          };
        }
      };
      _callbacks = new WeakMap();
      _DefaultStore_instances = new WeakSet();
      publish_fn = function(...args) {
        __privateGet(this, _callbacks).forEach((listener) => {
          listener(...args);
        });
      };
      __publicField(DefaultStore, "VERSION", package_default.version);
      lib_default = DefaultStore;
    }
  });

  // node_modules/lodash/isObject.js
  var require_isObject = __commonJS({
    "node_modules/lodash/isObject.js"(exports, module) {
      function isObject(value) {
        var type = typeof value;
        return value != null && (type == "object" || type == "function");
      }
      module.exports = isObject;
    }
  });

  // node_modules/lodash/_freeGlobal.js
  var require_freeGlobal = __commonJS({
    "node_modules/lodash/_freeGlobal.js"(exports, module) {
      var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
      module.exports = freeGlobal;
    }
  });

  // node_modules/lodash/_root.js
  var require_root = __commonJS({
    "node_modules/lodash/_root.js"(exports, module) {
      var freeGlobal = require_freeGlobal();
      var freeSelf = typeof self == "object" && self && self.Object === Object && self;
      var root = freeGlobal || freeSelf || Function("return this")();
      module.exports = root;
    }
  });

  // node_modules/lodash/now.js
  var require_now = __commonJS({
    "node_modules/lodash/now.js"(exports, module) {
      var root = require_root();
      var now = function() {
        return root.Date.now();
      };
      module.exports = now;
    }
  });

  // node_modules/lodash/_trimmedEndIndex.js
  var require_trimmedEndIndex = __commonJS({
    "node_modules/lodash/_trimmedEndIndex.js"(exports, module) {
      var reWhitespace = /\s/;
      function trimmedEndIndex(string) {
        var index = string.length;
        while (index-- && reWhitespace.test(string.charAt(index))) {
        }
        return index;
      }
      module.exports = trimmedEndIndex;
    }
  });

  // node_modules/lodash/_baseTrim.js
  var require_baseTrim = __commonJS({
    "node_modules/lodash/_baseTrim.js"(exports, module) {
      var trimmedEndIndex = require_trimmedEndIndex();
      var reTrimStart = /^\s+/;
      function baseTrim(string) {
        return string ? string.slice(0, trimmedEndIndex(string) + 1).replace(reTrimStart, "") : string;
      }
      module.exports = baseTrim;
    }
  });

  // node_modules/lodash/_Symbol.js
  var require_Symbol = __commonJS({
    "node_modules/lodash/_Symbol.js"(exports, module) {
      var root = require_root();
      var Symbol2 = root.Symbol;
      module.exports = Symbol2;
    }
  });

  // node_modules/lodash/_getRawTag.js
  var require_getRawTag = __commonJS({
    "node_modules/lodash/_getRawTag.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var objectProto = Object.prototype;
      var hasOwnProperty = objectProto.hasOwnProperty;
      var nativeObjectToString = objectProto.toString;
      var symToStringTag = Symbol2 ? Symbol2.toStringTag : void 0;
      function getRawTag(value) {
        var isOwn = hasOwnProperty.call(value, symToStringTag), tag = value[symToStringTag];
        try {
          value[symToStringTag] = void 0;
          var unmasked = true;
        } catch (e) {
        }
        var result = nativeObjectToString.call(value);
        if (unmasked) {
          if (isOwn) {
            value[symToStringTag] = tag;
          } else {
            delete value[symToStringTag];
          }
        }
        return result;
      }
      module.exports = getRawTag;
    }
  });

  // node_modules/lodash/_objectToString.js
  var require_objectToString = __commonJS({
    "node_modules/lodash/_objectToString.js"(exports, module) {
      var objectProto = Object.prototype;
      var nativeObjectToString = objectProto.toString;
      function objectToString(value) {
        return nativeObjectToString.call(value);
      }
      module.exports = objectToString;
    }
  });

  // node_modules/lodash/_baseGetTag.js
  var require_baseGetTag = __commonJS({
    "node_modules/lodash/_baseGetTag.js"(exports, module) {
      var Symbol2 = require_Symbol();
      var getRawTag = require_getRawTag();
      var objectToString = require_objectToString();
      var nullTag = "[object Null]";
      var undefinedTag = "[object Undefined]";
      var symToStringTag = Symbol2 ? Symbol2.toStringTag : void 0;
      function baseGetTag(value) {
        if (value == null) {
          return value === void 0 ? undefinedTag : nullTag;
        }
        return symToStringTag && symToStringTag in Object(value) ? getRawTag(value) : objectToString(value);
      }
      module.exports = baseGetTag;
    }
  });

  // node_modules/lodash/isObjectLike.js
  var require_isObjectLike = __commonJS({
    "node_modules/lodash/isObjectLike.js"(exports, module) {
      function isObjectLike(value) {
        return value != null && typeof value == "object";
      }
      module.exports = isObjectLike;
    }
  });

  // node_modules/lodash/isSymbol.js
  var require_isSymbol = __commonJS({
    "node_modules/lodash/isSymbol.js"(exports, module) {
      var baseGetTag = require_baseGetTag();
      var isObjectLike = require_isObjectLike();
      var symbolTag = "[object Symbol]";
      function isSymbol(value) {
        return typeof value == "symbol" || isObjectLike(value) && baseGetTag(value) == symbolTag;
      }
      module.exports = isSymbol;
    }
  });

  // node_modules/lodash/toNumber.js
  var require_toNumber = __commonJS({
    "node_modules/lodash/toNumber.js"(exports, module) {
      var baseTrim = require_baseTrim();
      var isObject = require_isObject();
      var isSymbol = require_isSymbol();
      var NAN = 0 / 0;
      var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
      var reIsBinary = /^0b[01]+$/i;
      var reIsOctal = /^0o[0-7]+$/i;
      var freeParseInt = parseInt;
      function toNumber(value) {
        if (typeof value == "number") {
          return value;
        }
        if (isSymbol(value)) {
          return NAN;
        }
        if (isObject(value)) {
          var other = typeof value.valueOf == "function" ? value.valueOf() : value;
          value = isObject(other) ? other + "" : other;
        }
        if (typeof value != "string") {
          return value === 0 ? value : +value;
        }
        value = baseTrim(value);
        var isBinary = reIsBinary.test(value);
        return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
      }
      module.exports = toNumber;
    }
  });

  // node_modules/lodash/debounce.js
  var require_debounce = __commonJS({
    "node_modules/lodash/debounce.js"(exports, module) {
      var isObject = require_isObject();
      var now = require_now();
      var toNumber = require_toNumber();
      var FUNC_ERROR_TEXT = "Expected a function";
      var nativeMax = Math.max;
      var nativeMin = Math.min;
      function debounce(func, wait, options) {
        var lastArgs, lastThis, maxWait, result, timerId, lastCallTime, lastInvokeTime = 0, leading = false, maxing = false, trailing = true;
        if (typeof func != "function") {
          throw new TypeError(FUNC_ERROR_TEXT);
        }
        wait = toNumber(wait) || 0;
        if (isObject(options)) {
          leading = !!options.leading;
          maxing = "maxWait" in options;
          maxWait = maxing ? nativeMax(toNumber(options.maxWait) || 0, wait) : maxWait;
          trailing = "trailing" in options ? !!options.trailing : trailing;
        }
        function invokeFunc(time) {
          var args = lastArgs, thisArg = lastThis;
          lastArgs = lastThis = void 0;
          lastInvokeTime = time;
          result = func.apply(thisArg, args);
          return result;
        }
        function leadingEdge(time) {
          lastInvokeTime = time;
          timerId = setTimeout(timerExpired, wait);
          return leading ? invokeFunc(time) : result;
        }
        function remainingWait(time) {
          var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime, timeWaiting = wait - timeSinceLastCall;
          return maxing ? nativeMin(timeWaiting, maxWait - timeSinceLastInvoke) : timeWaiting;
        }
        function shouldInvoke(time) {
          var timeSinceLastCall = time - lastCallTime, timeSinceLastInvoke = time - lastInvokeTime;
          return lastCallTime === void 0 || timeSinceLastCall >= wait || timeSinceLastCall < 0 || maxing && timeSinceLastInvoke >= maxWait;
        }
        function timerExpired() {
          var time = now();
          if (shouldInvoke(time)) {
            return trailingEdge(time);
          }
          timerId = setTimeout(timerExpired, remainingWait(time));
        }
        function trailingEdge(time) {
          timerId = void 0;
          if (trailing && lastArgs) {
            return invokeFunc(time);
          }
          lastArgs = lastThis = void 0;
          return result;
        }
        function cancel() {
          if (timerId !== void 0) {
            clearTimeout(timerId);
          }
          lastInvokeTime = 0;
          lastArgs = lastCallTime = lastThis = timerId = void 0;
        }
        function flush() {
          return timerId === void 0 ? result : trailingEdge(now());
        }
        function debounced() {
          var time = now(), isInvoking = shouldInvoke(time);
          lastArgs = arguments;
          lastThis = this;
          lastCallTime = time;
          if (isInvoking) {
            if (timerId === void 0) {
              return leadingEdge(lastCallTime);
            }
            if (maxing) {
              clearTimeout(timerId);
              timerId = setTimeout(timerExpired, wait);
              return invokeFunc(lastCallTime);
            }
          }
          if (timerId === void 0) {
            timerId = setTimeout(timerExpired, wait);
          }
          return result;
        }
        debounced.cancel = cancel;
        debounced.flush = flush;
        return debounced;
      }
      module.exports = debounce;
    }
  });

  // node_modules/lodash/throttle.js
  var require_throttle = __commonJS({
    "node_modules/lodash/throttle.js"(exports, module) {
      var debounce = require_debounce();
      var isObject = require_isObject();
      var FUNC_ERROR_TEXT = "Expected a function";
      function throttle2(func, wait, options) {
        var leading = true, trailing = true;
        if (typeof func != "function") {
          throw new TypeError(FUNC_ERROR_TEXT);
        }
        if (isObject(options)) {
          leading = "leading" in options ? !!options.leading : leading;
          trailing = "trailing" in options ? !!options.trailing : trailing;
        }
        return debounce(func, wait, {
          "leading": leading,
          "maxWait": wait,
          "trailing": trailing
        });
      }
      module.exports = throttle2;
    }
  });

  // node_modules/namespace-emitter/index.js
  var require_namespace_emitter = __commonJS({
    "node_modules/namespace-emitter/index.js"(exports, module) {
      module.exports = function createNamespaceEmitter() {
        var emitter = {};
        var _fns = emitter._fns = {};
        emitter.emit = function emit(event, arg1, arg2, arg3, arg4, arg5, arg6) {
          var toEmit = getListeners(event);
          if (toEmit.length) {
            emitAll(event, toEmit, [arg1, arg2, arg3, arg4, arg5, arg6]);
          }
        };
        emitter.on = function on(event, fn) {
          if (!_fns[event]) {
            _fns[event] = [];
          }
          _fns[event].push(fn);
        };
        emitter.once = function once(event, fn) {
          function one() {
            fn.apply(this, arguments);
            emitter.off(event, one);
          }
          this.on(event, one);
        };
        emitter.off = function off(event, fn) {
          var keep = [];
          if (event && fn) {
            var fns = this._fns[event];
            var i = 0;
            var l = fns ? fns.length : 0;
            for (i; i < l; i++) {
              if (fns[i] !== fn) {
                keep.push(fns[i]);
              }
            }
          }
          keep.length ? this._fns[event] = keep : delete this._fns[event];
        };
        function getListeners(e) {
          var out = _fns[e] ? _fns[e] : [];
          var idx = e.indexOf(":");
          var args = idx === -1 ? [e] : [e.substring(0, idx), e.substring(idx + 1)];
          var keys = Object.keys(_fns);
          var i = 0;
          var l = keys.length;
          for (i; i < l; i++) {
            var key = keys[i];
            if (key === "*") {
              out = out.concat(_fns[key]);
            }
            if (args.length === 2 && args[0] === key) {
              out = out.concat(_fns[key]);
              break;
            }
          }
          return out;
        }
        function emitAll(e, fns, args) {
          var i = 0;
          var l = fns.length;
          for (i; i < l; i++) {
            if (!fns[i]) break;
            fns[i].event = e;
            fns[i].apply(fns[i], args);
          }
        }
        return emitter;
      };
    }
  });

  // node_modules/nanoid/non-secure/index.js
  var urlAlphabet, nanoid;
  var init_non_secure = __esm({
    "node_modules/nanoid/non-secure/index.js"() {
      urlAlphabet = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";
      nanoid = (size = 21) => {
        let id = "";
        let i = size | 0;
        while (i--) {
          id += urlAlphabet[Math.random() * 64 | 0];
        }
        return id;
      };
    }
  });

  // node_modules/@uppy/core/package.json
  var package_default2;
  var init_package2 = __esm({
    "node_modules/@uppy/core/package.json"() {
      package_default2 = {
        name: "@uppy/core",
        description: "Core module for the extensible JavaScript file upload widget with support for drag&drop, resumable uploads, previews, restrictions, file processing/encoding, remote providers like Instagram, Dropbox, Google Drive, S3 and more :dog:",
        version: "5.2.0",
        license: "MIT",
        style: "dist/style.min.css",
        type: "module",
        sideEffects: [
          "*.css"
        ],
        scripts: {
          build: "tsc --build tsconfig.build.json",
          "build:css": "sass --load-path=../../ src/style.scss dist/style.css && postcss dist/style.css -u cssnano -o dist/style.min.css",
          typecheck: "tsc --build",
          test: "vitest run --environment=jsdom --silent='passed-only'"
        },
        keywords: [
          "file uploader",
          "uppy",
          "uppy-plugin"
        ],
        homepage: "https://uppy.io",
        bugs: {
          url: "https://github.com/transloadit/uppy/issues"
        },
        repository: {
          type: "git",
          url: "git+https://github.com/transloadit/uppy.git"
        },
        files: [
          "src",
          "lib",
          "dist",
          "CHANGELOG.md"
        ],
        exports: {
          ".": "./lib/index.js",
          "./css/style.min.css": "./dist/style.min.css",
          "./css/style.css": "./dist/style.css",
          "./css/style.scss": "./src/style.scss",
          "./package.json": "./package.json"
        },
        dependencies: {
          "@transloadit/prettier-bytes": "^0.3.4",
          "@uppy/store-default": "^5.0.0",
          "@uppy/utils": "^7.1.4",
          lodash: "^4.17.21",
          "mime-match": "^1.0.2",
          "namespace-emitter": "^2.0.1",
          nanoid: "^5.0.9",
          preact: "^10.5.13"
        },
        devDependencies: {
          "@types/deep-freeze": "^0",
          cssnano: "^7.0.7",
          "deep-freeze": "^0.0.1",
          jsdom: "^26.1.0",
          postcss: "^8.5.6",
          "postcss-cli": "^11.0.1",
          sass: "^1.89.2",
          typescript: "^5.8.3",
          vitest: "^3.2.4"
        }
      };
    }
  });

  // node_modules/@uppy/core/lib/getFileName.js
  function getFileName(fileType, fileDescriptor) {
    if (fileDescriptor.name) {
      return fileDescriptor.name;
    }
    if (fileType.split("/")[0] === "image") {
      return `${fileType.split("/")[0]}.${fileType.split("/")[1]}`;
    }
    return "noname";
  }
  var init_getFileName = __esm({
    "node_modules/@uppy/core/lib/getFileName.js"() {
    }
  });

  // node_modules/@uppy/core/lib/locale.js
  var locale_default;
  var init_locale = __esm({
    "node_modules/@uppy/core/lib/locale.js"() {
      locale_default = {
        strings: {
          addBulkFilesFailed: {
            0: "Failed to add %{smart_count} file due to an internal error",
            1: "Failed to add %{smart_count} files due to internal errors"
          },
          youCanOnlyUploadX: {
            0: "You can only upload %{smart_count} file",
            1: "You can only upload %{smart_count} files"
          },
          youHaveToAtLeastSelectX: {
            0: "You have to select at least %{smart_count} file",
            1: "You have to select at least %{smart_count} files"
          },
          aggregateExceedsSize: "You selected %{size} of files, but maximum allowed size is %{sizeAllowed}",
          exceedsSize: "%{file} exceeds maximum allowed size of %{size}",
          missingRequiredMetaField: "Missing required meta fields",
          missingRequiredMetaFieldOnFile: "Missing required meta fields in %{fileName}",
          inferiorSize: "This file is smaller than the allowed size of %{size}",
          youCanOnlyUploadFileTypes: "You can only upload: %{types}",
          noMoreFilesAllowed: "Cannot add more files",
          noDuplicates: "Cannot add the duplicate file '%{fileName}', it already exists",
          companionError: "Connection with Companion failed",
          authAborted: "Authentication aborted",
          companionUnauthorizeHint: "To unauthorize to your %{provider} account, please go to %{url}",
          failedToUpload: "Failed to upload %{file}",
          noInternetConnection: "No Internet connection",
          connectedToInternet: "Connected to the Internet",
          // Strings for remote providers
          noFilesFound: "You have no files or folders here",
          noSearchResults: "Unfortunately, there are no results for this search",
          selectX: {
            0: "Select %{smart_count}",
            1: "Select %{smart_count}"
          },
          allFilesFromFolderNamed: "All files from folder %{name}",
          openFolderNamed: "Open folder %{name}",
          cancel: "Cancel",
          logOut: "Log out",
          logIn: "Log in",
          pickFiles: "Pick files",
          pickPhotos: "Pick photos",
          filter: "Filter",
          resetFilter: "Reset filter",
          loading: "Loading...",
          loadedXFiles: "Loaded %{numFiles} files",
          authenticateWithTitle: "Please authenticate with %{pluginName} to select files",
          authenticateWith: "Connect to %{pluginName}",
          signInWithGoogle: "Sign in with Google",
          searchImages: "Search for images",
          enterTextToSearch: "Enter text to search for images",
          search: "Search",
          resetSearch: "Reset search",
          emptyFolderAdded: "No files were added from empty folder",
          addedNumFiles: "Added %{numFiles} file(s)",
          folderAlreadyAdded: 'The folder "%{folder}" was already added',
          folderAdded: {
            0: "Added %{smart_count} file from %{folder}",
            1: "Added %{smart_count} files from %{folder}"
          },
          additionalRestrictionsFailed: "%{count} additional restrictions were not fulfilled",
          unnamed: "Unnamed",
          pleaseWait: "Please wait"
        }
      };
    }
  });

  // node_modules/@uppy/core/lib/supportsUploadProgress.js
  function supportsUploadProgress(userAgent) {
    if (userAgent == null && typeof navigator !== "undefined") {
      userAgent = navigator.userAgent;
    }
    if (!userAgent)
      return true;
    const m = /Edge\/(\d+\.\d+)/.exec(userAgent);
    if (!m)
      return true;
    const edgeVersion = m[1];
    const version2 = edgeVersion.split(".", 2);
    const major = parseInt(version2[0], 10);
    const minor = parseInt(version2[1], 10);
    if (major < 15 || major === 15 && minor < 15063) {
      return true;
    }
    if (major > 18 || major === 18 && minor >= 18218) {
      return true;
    }
    return false;
  }
  var init_supportsUploadProgress = __esm({
    "node_modules/@uppy/core/lib/supportsUploadProgress.js"() {
    }
  });

  // node_modules/@uppy/core/lib/Uppy.js
  var import_throttle, import_namespace_emitter, defaultUploadState, _plugins, _restricter, _storeUnsubscribe, _emitter, _preProcessors, _uploaders, _postProcessors, _Uppy_instances, informAndEmit_fn, checkRequiredMetaFieldsOnFile_fn, checkRequiredMetaFields_fn, assertNewUploadAllowed_fn, transformFile_fn, startIfAutoProceed_fn, checkAndUpdateFileState_fn, getFilesToRetry_fn, doRetryAll_fn, _handleUploadProgress, updateTotalProgress_fn, _updateTotalProgressThrottled, calculateTotalProgress_fn, addListeners_fn, _updateOnlineStatus, _requestClientById, createUpload_fn, getUpload_fn, removeUpload_fn, runUpload_fn, _Uppy, Uppy, Uppy_default;
  var init_Uppy = __esm({
    "node_modules/@uppy/core/lib/Uppy.js"() {
      init_lib2();
      init_lib();
      import_throttle = __toESM(require_throttle(), 1);
      import_namespace_emitter = __toESM(require_namespace_emitter(), 1);
      init_non_secure();
      init_package2();
      init_getFileName();
      init_locale();
      init_loggers();
      init_Restricter();
      init_supportsUploadProgress();
      defaultUploadState = {
        totalProgress: 0,
        allowNewUpload: true,
        error: null,
        recoveredState: null
      };
      _Uppy = class _Uppy {
        /**
         * Instantiate Uppy
         */
        constructor(opts) {
          __privateAdd(this, _Uppy_instances);
          __privateAdd(this, _plugins, /* @__PURE__ */ Object.create(null));
          __privateAdd(this, _restricter);
          __privateAdd(this, _storeUnsubscribe);
          __privateAdd(this, _emitter, (0, import_namespace_emitter.default)());
          __privateAdd(this, _preProcessors, /* @__PURE__ */ new Set());
          __privateAdd(this, _uploaders, /* @__PURE__ */ new Set());
          __privateAdd(this, _postProcessors, /* @__PURE__ */ new Set());
          __publicField(this, "defaultLocale");
          __publicField(this, "locale");
          // The user optionally passes in options, but we set defaults for missing options.
          // We consider all options present after the contructor has run.
          __publicField(this, "opts");
          __publicField(this, "store");
          // Warning: do not use this from a plugin, as it will cause the plugins' translations to be missing
          __publicField(this, "i18n");
          __publicField(this, "i18nArray");
          __publicField(this, "scheduledAutoProceed", null);
          __publicField(this, "wasOffline", false);
          __privateAdd(this, _handleUploadProgress, (file, progress) => {
            const fileInState = file ? this.getFile(file.id) : void 0;
            if (file == null || !fileInState) {
              this.log(`Not setting progress for a file that has been removed: ${file?.id}`);
              return;
            }
            if (fileInState.progress.percentage === 100) {
              this.log(`Not setting progress for a file that has been already uploaded: ${file.id}`);
              return;
            }
            const newProgress = {
              bytesTotal: progress.bytesTotal,
              // bytesTotal may be null or zero; in that case we can't divide by it
              percentage: progress.bytesTotal != null && Number.isFinite(progress.bytesTotal) && progress.bytesTotal > 0 ? Math.round(progress.bytesUploaded / progress.bytesTotal * 100) : void 0
            };
            if (fileInState.progress.uploadStarted != null) {
              this.setFileState(file.id, {
                progress: {
                  ...fileInState.progress,
                  ...newProgress,
                  bytesUploaded: progress.bytesUploaded
                }
              });
            } else {
              this.setFileState(file.id, {
                progress: {
                  ...fileInState.progress,
                  ...newProgress
                }
              });
            }
            __privateGet(this, _updateTotalProgressThrottled).call(this);
          });
          // ___Why throttle at 500ms?
          //    - We must throttle at >250ms for superfocus in Dashboard to work well
          //    (because animation takes 0.25s, and we want to wait for all animations to be over before refocusing).
          //    [Practical Check]: if thottle is at 100ms, then if you are uploading a file,
          //    and click 'ADD MORE FILES', - focus won't activate in Firefox.
          //    - We must throttle at around >500ms to avoid performance lags.
          //    [Practical Check] Firefox, try to upload a big file for a prolonged period of time. Laptop will start to heat up.
          __privateAdd(this, _updateTotalProgressThrottled, (0, import_throttle.default)(() => __privateMethod(this, _Uppy_instances, updateTotalProgress_fn).call(this), 500, { leading: true, trailing: true }));
          __privateAdd(this, _updateOnlineStatus, this.updateOnlineStatus.bind(this));
          // We need to store request clients by a unique ID, so we can share RequestClient instances across files
          // this allows us to do rate limiting and synchronous operations like refreshing provider tokens
          // example: refreshing tokens: if each file has their own requestclient,
          // we don't have any way to synchronize all requests in order to
          // - block all requests
          // - refresh the token
          // - unblock all requests and allow them to run with a the new access token
          // back when we had a requestclient per file, once an access token expired,
          // all 6 files would go ahead and refresh the token at the same time
          // (calling /refresh-token up to 6 times), which will probably fail for some providers
          __privateAdd(this, _requestClientById, /* @__PURE__ */ new Map());
          this.defaultLocale = locale_default;
          const defaultOptions5 = {
            id: "uppy",
            autoProceed: false,
            allowMultipleUploadBatches: true,
            debug: false,
            restrictions: defaultOptions,
            meta: {},
            onBeforeFileAdded: (file, files) => !Object.hasOwn(files, file.id),
            onBeforeUpload: (files) => files,
            store: new lib_default(),
            logger: justErrorsLogger,
            infoTimeout: 5e3
          };
          const merged = { ...defaultOptions5, ...opts };
          this.opts = {
            ...merged,
            restrictions: {
              ...defaultOptions5.restrictions,
              ...opts?.restrictions
            }
          };
          if (opts?.logger && opts.debug) {
            this.log("You are using a custom `logger`, but also set `debug: true`, which uses built-in logger to output logs to console. Ignoring `debug: true` and using your custom `logger`.", "warning");
          } else if (opts?.debug) {
            this.opts.logger = debugLogger;
          }
          this.log(`Using Core v${_Uppy.VERSION}`);
          this.i18nInit();
          this.store = this.opts.store;
          this.setState({
            ...defaultUploadState,
            plugins: {},
            files: {},
            currentUploads: {},
            capabilities: {
              uploadProgress: supportsUploadProgress(),
              individualCancellation: true,
              resumableUploads: false
            },
            meta: { ...this.opts.meta },
            info: []
          });
          __privateSet(this, _restricter, new Restricter(() => this.opts, () => this.i18n));
          __privateSet(this, _storeUnsubscribe, this.store.subscribe((prevState, nextState, patch) => {
            this.emit("state-update", prevState, nextState, patch);
            this.updateAll(nextState);
          }));
          if (this.opts.debug && typeof window !== "undefined") {
            window[this.opts.id] = this;
          }
          __privateMethod(this, _Uppy_instances, addListeners_fn).call(this);
        }
        emit(event, ...args) {
          __privateGet(this, _emitter).emit(event, ...args);
        }
        on(event, callback) {
          __privateGet(this, _emitter).on(event, callback);
          return this;
        }
        once(event, callback) {
          __privateGet(this, _emitter).once(event, callback);
          return this;
        }
        off(event, callback) {
          __privateGet(this, _emitter).off(event, callback);
          return this;
        }
        /**
         * Iterate on all plugins and run `update` on them.
         * Called each time state changes.
         *
         */
        updateAll(state) {
          this.iteratePlugins((plugin) => {
            plugin.update(state);
          });
        }
        /**
         * Updates state with a patch
         */
        setState(patch) {
          this.store.setState(patch);
        }
        /**
         * Returns current state.
         */
        getState() {
          return this.store.getState();
        }
        patchFilesState(filesWithNewState) {
          const existingFilesState = this.getState().files;
          this.setState({
            files: {
              ...existingFilesState,
              ...Object.fromEntries(Object.entries(filesWithNewState).map(([fileID, newFileState]) => [
                fileID,
                {
                  ...existingFilesState[fileID],
                  ...newFileState
                }
              ]))
            }
          });
        }
        /**
         * Shorthand to set state for a specific file.
         */
        setFileState(fileID, state) {
          if (!this.getState().files[fileID]) {
            throw new Error(`Can\u2019t set state for ${fileID} (the file could have been removed)`);
          }
          this.patchFilesState({ [fileID]: state });
        }
        i18nInit() {
          const onMissingKey = (key) => this.log(`Missing i18n string: ${key}`, "error");
          const translator = new Translator([this.defaultLocale, this.opts.locale], {
            onMissingKey
          });
          this.i18n = translator.translate.bind(translator);
          this.i18nArray = translator.translateArray.bind(translator);
          this.locale = translator.locale;
        }
        setOptions(newOpts) {
          this.opts = {
            ...this.opts,
            ...newOpts,
            restrictions: {
              ...this.opts.restrictions,
              ...newOpts?.restrictions
            }
          };
          if (newOpts.meta) {
            this.setMeta(newOpts.meta);
          }
          this.i18nInit();
          if (newOpts.locale) {
            this.iteratePlugins((plugin) => {
              plugin.setOptions(newOpts);
            });
          }
          this.setState(void 0);
        }
        resetProgress() {
          const defaultProgress = {
            percentage: 0,
            bytesUploaded: false,
            uploadComplete: false,
            uploadStarted: null
          };
          const files = { ...this.getState().files };
          const updatedFiles = /* @__PURE__ */ Object.create(null);
          Object.keys(files).forEach((fileID) => {
            updatedFiles[fileID] = {
              ...files[fileID],
              progress: {
                ...files[fileID].progress,
                ...defaultProgress
              },
              // @ts-expect-error these typed are inserted
              // into the namespace in their respective packages
              // but core isn't ware of those
              tus: void 0,
              transloadit: void 0
            };
          });
          this.setState({ files: updatedFiles, ...defaultUploadState });
        }
        clear() {
          const { capabilities, currentUploads } = this.getState();
          if (Object.keys(currentUploads).length > 0 && !capabilities.individualCancellation) {
            throw new Error("The installed uploader plugin does not allow removing files during an upload.");
          }
          this.setState({ ...defaultUploadState, files: {} });
        }
        addPreProcessor(fn) {
          __privateGet(this, _preProcessors).add(fn);
        }
        removePreProcessor(fn) {
          return __privateGet(this, _preProcessors).delete(fn);
        }
        addPostProcessor(fn) {
          __privateGet(this, _postProcessors).add(fn);
        }
        removePostProcessor(fn) {
          return __privateGet(this, _postProcessors).delete(fn);
        }
        addUploader(fn) {
          __privateGet(this, _uploaders).add(fn);
        }
        removeUploader(fn) {
          return __privateGet(this, _uploaders).delete(fn);
        }
        setMeta(data) {
          const updatedMeta = { ...this.getState().meta, ...data };
          const updatedFiles = { ...this.getState().files };
          Object.keys(updatedFiles).forEach((fileID) => {
            updatedFiles[fileID] = {
              ...updatedFiles[fileID],
              meta: { ...updatedFiles[fileID].meta, ...data }
            };
          });
          this.log("Adding metadata:");
          this.log(data);
          this.setState({
            meta: updatedMeta,
            files: updatedFiles
          });
        }
        setFileMeta(fileID, data) {
          const updatedFiles = { ...this.getState().files };
          if (!updatedFiles[fileID]) {
            this.log(`Was trying to set metadata for a file that has been removed: ${fileID}`);
            return;
          }
          const newMeta = { ...updatedFiles[fileID].meta, ...data };
          updatedFiles[fileID] = { ...updatedFiles[fileID], meta: newMeta };
          this.setState({ files: updatedFiles });
        }
        /**
         * Get a file object.
         */
        getFile(fileID) {
          return this.getState().files[fileID];
        }
        /**
         * Get all files in an array.
         */
        getFiles() {
          const { files } = this.getState();
          return Object.values(files);
        }
        getFilesByIds(ids) {
          return ids.map((id) => this.getFile(id));
        }
        getObjectOfFilesPerState() {
          const { files: filesObject, totalProgress, error } = this.getState();
          const files = Object.values(filesObject);
          const inProgressFiles = [];
          const newFiles = [];
          const startedFiles = [];
          const uploadStartedFiles = [];
          const pausedFiles = [];
          const completeFiles = [];
          const erroredFiles = [];
          const inProgressNotPausedFiles = [];
          const processingFiles = [];
          for (const file of files) {
            const { progress } = file;
            if (!progress.uploadComplete && progress.uploadStarted) {
              inProgressFiles.push(file);
              if (!file.isPaused) {
                inProgressNotPausedFiles.push(file);
              }
            }
            if (!progress.uploadStarted) {
              newFiles.push(file);
            }
            if (progress.uploadStarted || progress.preprocess || progress.postprocess) {
              startedFiles.push(file);
            }
            if (progress.uploadStarted) {
              uploadStartedFiles.push(file);
            }
            if (file.isPaused) {
              pausedFiles.push(file);
            }
            if (progress.uploadComplete) {
              completeFiles.push(file);
            }
            if (file.error) {
              erroredFiles.push(file);
            }
            if (progress.preprocess || progress.postprocess) {
              processingFiles.push(file);
            }
          }
          return {
            newFiles,
            startedFiles,
            uploadStartedFiles,
            pausedFiles,
            completeFiles,
            erroredFiles,
            inProgressFiles,
            inProgressNotPausedFiles,
            processingFiles,
            isUploadStarted: uploadStartedFiles.length > 0,
            isAllComplete: totalProgress === 100 && completeFiles.length === files.length && processingFiles.length === 0,
            isAllErrored: !!error && erroredFiles.length === files.length,
            isAllPaused: inProgressFiles.length !== 0 && pausedFiles.length === inProgressFiles.length,
            isUploadInProgress: inProgressFiles.length > 0,
            isSomeGhost: files.some((file) => file.isGhost)
          };
        }
        validateRestrictions(file, files = this.getFiles()) {
          try {
            __privateGet(this, _restricter).validate(files, [file]);
          } catch (err) {
            return err;
          }
          return null;
        }
        validateSingleFile(file) {
          try {
            __privateGet(this, _restricter).validateSingleFile(file);
          } catch (err) {
            return err.message;
          }
          return null;
        }
        validateAggregateRestrictions(files) {
          const existingFiles = this.getFiles();
          try {
            __privateGet(this, _restricter).validateAggregateRestrictions(existingFiles, files);
          } catch (err) {
            return err.message;
          }
          return null;
        }
        checkIfFileAlreadyExists(fileID) {
          const { files } = this.getState();
          if (files[fileID] && !files[fileID].isGhost) {
            return true;
          }
          return false;
        }
        /**
         * Add a new file to `state.files`. This will run `onBeforeFileAdded`,
         * try to guess file type in a clever way, check file against restrictions,
         * and start an upload if `autoProceed === true`.
         */
        addFile(file) {
          const { nextFilesState, validFilesToAdd, errors } = __privateMethod(this, _Uppy_instances, checkAndUpdateFileState_fn).call(this, [file]);
          const restrictionErrors = errors.filter((error) => error.isRestriction);
          __privateMethod(this, _Uppy_instances, informAndEmit_fn).call(this, restrictionErrors);
          if (errors.length > 0)
            throw errors[0];
          this.setState({ files: nextFilesState });
          const [firstValidFileToAdd] = validFilesToAdd;
          this.emit("file-added", firstValidFileToAdd);
          this.emit("files-added", validFilesToAdd);
          this.log(`Added file: ${firstValidFileToAdd.name}, ${firstValidFileToAdd.id}, mime type: ${firstValidFileToAdd.type}`);
          __privateMethod(this, _Uppy_instances, startIfAutoProceed_fn).call(this);
          return firstValidFileToAdd.id;
        }
        /**
         * Add multiple files to `state.files`. See the `addFile()` documentation.
         *
         * If an error occurs while adding a file, it is logged and the user is notified.
         * This is good for UI plugins, but not for programmatic use.
         * Programmatic users should usually still use `addFile()` on individual files.
         */
        addFiles(fileDescriptors) {
          const { nextFilesState, validFilesToAdd, errors } = __privateMethod(this, _Uppy_instances, checkAndUpdateFileState_fn).call(this, fileDescriptors);
          const restrictionErrors = errors.filter((error) => error.isRestriction);
          __privateMethod(this, _Uppy_instances, informAndEmit_fn).call(this, restrictionErrors);
          const nonRestrictionErrors = errors.filter((error) => !error.isRestriction);
          if (nonRestrictionErrors.length > 0) {
            let message = "Multiple errors occurred while adding files:\n";
            nonRestrictionErrors.forEach((subError) => {
              message += `
 * ${subError.message}`;
            });
            this.info({
              message: this.i18n("addBulkFilesFailed", {
                smart_count: nonRestrictionErrors.length
              }),
              details: message
            }, "error", this.opts.infoTimeout);
            if (typeof AggregateError === "function") {
              throw new AggregateError(nonRestrictionErrors, message);
            } else {
              const err = new Error(message);
              err.errors = nonRestrictionErrors;
              throw err;
            }
          }
          this.setState({ files: nextFilesState });
          validFilesToAdd.forEach((file) => {
            this.emit("file-added", file);
          });
          this.emit("files-added", validFilesToAdd);
          if (validFilesToAdd.length > 5) {
            this.log(`Added batch of ${validFilesToAdd.length} files`);
          } else {
            Object.values(validFilesToAdd).forEach((file) => {
              this.log(`Added file: ${file.name}
 id: ${file.id}
 type: ${file.type}`);
            });
          }
          if (validFilesToAdd.length > 0) {
            __privateMethod(this, _Uppy_instances, startIfAutoProceed_fn).call(this);
          }
        }
        removeFiles(fileIDs) {
          const { files, currentUploads } = this.getState();
          const updatedFiles = { ...files };
          const updatedUploads = { ...currentUploads };
          const removedFiles = /* @__PURE__ */ Object.create(null);
          fileIDs.forEach((fileID) => {
            if (files[fileID]) {
              removedFiles[fileID] = files[fileID];
              delete updatedFiles[fileID];
            }
          });
          function fileIsNotRemoved(uploadFileID) {
            return removedFiles[uploadFileID] === void 0;
          }
          Object.keys(updatedUploads).forEach((uploadID) => {
            const newFileIDs = currentUploads[uploadID].fileIDs.filter(fileIsNotRemoved);
            if (newFileIDs.length === 0) {
              delete updatedUploads[uploadID];
              return;
            }
            const { capabilities } = this.getState();
            if (newFileIDs.length !== currentUploads[uploadID].fileIDs.length && !capabilities.individualCancellation) {
              throw new Error("The installed uploader plugin does not allow removing files during an upload.");
            }
            updatedUploads[uploadID] = {
              ...currentUploads[uploadID],
              fileIDs: newFileIDs
            };
          });
          const stateUpdate = {
            currentUploads: updatedUploads,
            files: updatedFiles
          };
          if (Object.keys(updatedFiles).length === 0) {
            stateUpdate.allowNewUpload = true;
            stateUpdate.error = null;
            stateUpdate.recoveredState = null;
          }
          this.setState(stateUpdate);
          __privateGet(this, _updateTotalProgressThrottled).call(this);
          const removedFileIDs = Object.keys(removedFiles);
          removedFileIDs.forEach((fileID) => {
            this.emit("file-removed", removedFiles[fileID]);
          });
          if (removedFileIDs.length > 5) {
            this.log(`Removed ${removedFileIDs.length} files`);
          } else {
            this.log(`Removed files: ${removedFileIDs.join(", ")}`);
          }
        }
        removeFile(fileID) {
          this.removeFiles([fileID]);
        }
        pauseResume(fileID) {
          if (!this.getState().capabilities.resumableUploads || this.getFile(fileID).progress.uploadComplete) {
            return void 0;
          }
          const file = this.getFile(fileID);
          const wasPaused = file.isPaused || false;
          const isPaused = !wasPaused;
          this.setFileState(fileID, {
            isPaused
          });
          this.emit("upload-pause", file, isPaused);
          return isPaused;
        }
        pauseAll() {
          const updatedFiles = { ...this.getState().files };
          const inProgressUpdatedFiles = Object.keys(updatedFiles).filter((file) => {
            return !updatedFiles[file].progress.uploadComplete && updatedFiles[file].progress.uploadStarted;
          });
          inProgressUpdatedFiles.forEach((file) => {
            const updatedFile = { ...updatedFiles[file], isPaused: true };
            updatedFiles[file] = updatedFile;
          });
          this.setState({ files: updatedFiles });
          this.emit("pause-all");
        }
        resumeAll() {
          const updatedFiles = { ...this.getState().files };
          const inProgressUpdatedFiles = Object.keys(updatedFiles).filter((file) => {
            return !updatedFiles[file].progress.uploadComplete && updatedFiles[file].progress.uploadStarted;
          });
          inProgressUpdatedFiles.forEach((file) => {
            const updatedFile = {
              ...updatedFiles[file],
              isPaused: false,
              error: null
            };
            updatedFiles[file] = updatedFile;
          });
          this.setState({ files: updatedFiles });
          this.emit("resume-all");
        }
        async retryAll() {
          const result = await __privateMethod(this, _Uppy_instances, doRetryAll_fn).call(this);
          this.emit("complete", result);
          return result;
        }
        cancelAll() {
          this.emit("cancel-all");
          const { files } = this.getState();
          const fileIDs = Object.keys(files);
          if (fileIDs.length) {
            this.removeFiles(fileIDs);
          }
          this.setState(defaultUploadState);
        }
        /**
         * Retry a specific file that has errored.
         */
        retryUpload(fileID) {
          this.setFileState(fileID, {
            error: null,
            isPaused: false
          });
          this.emit("upload-retry", this.getFile(fileID));
          const uploadID = __privateMethod(this, _Uppy_instances, createUpload_fn).call(this, [fileID], {
            forceAllowNewUpload: true
            // create new upload even if allowNewUpload: false
          });
          return __privateMethod(this, _Uppy_instances, runUpload_fn).call(this, uploadID);
        }
        logout() {
          this.iteratePlugins((plugin) => {
            ;
            plugin.provider?.logout?.();
          });
        }
        [/* @__PURE__ */ Symbol.for("uppy test: updateTotalProgress")]() {
          return __privateMethod(this, _Uppy_instances, updateTotalProgress_fn).call(this);
        }
        updateOnlineStatus() {
          const online = window.navigator.onLine ?? true;
          if (!online) {
            this.emit("is-offline");
            this.info(this.i18n("noInternetConnection"), "error", 0);
            this.wasOffline = true;
          } else {
            this.emit("is-online");
            if (this.wasOffline) {
              this.emit("back-online");
              this.info(this.i18n("connectedToInternet"), "success", 3e3);
              this.wasOffline = false;
            }
          }
        }
        getID() {
          return this.opts.id;
        }
        /**
         * Registers a plugin with Core.
         */
        use(Plugin, ...args) {
          if (typeof Plugin !== "function") {
            const msg = `Expected a plugin class, but got ${Plugin === null ? "null" : typeof Plugin}. Please verify that the plugin was imported and spelled correctly.`;
            throw new TypeError(msg);
          }
          const plugin = new Plugin(this, ...args);
          const pluginId = plugin.id;
          if (!pluginId) {
            throw new Error("Your plugin must have an id");
          }
          if (!plugin.type) {
            throw new Error("Your plugin must have a type");
          }
          const existsPluginAlready = this.getPlugin(pluginId);
          if (existsPluginAlready) {
            const msg = `Already found a plugin named '${existsPluginAlready.id}'. Tried to use: '${pluginId}'.
Uppy plugins must have unique \`id\` options.`;
            throw new Error(msg);
          }
          if (Plugin.VERSION) {
            this.log(`Using ${pluginId} v${Plugin.VERSION}`);
          }
          if (plugin.type in __privateGet(this, _plugins)) {
            __privateGet(this, _plugins)[plugin.type].push(plugin);
          } else {
            __privateGet(this, _plugins)[plugin.type] = [plugin];
          }
          plugin.install();
          this.emit("plugin-added", plugin);
          return this;
        }
        getPlugin(id) {
          for (const plugins of Object.values(__privateGet(this, _plugins))) {
            const foundPlugin = plugins.find((plugin) => plugin.id === id);
            if (foundPlugin != null) {
              return foundPlugin;
            }
          }
          return void 0;
        }
        [/* @__PURE__ */ Symbol.for("uppy test: getPlugins")](type) {
          return __privateGet(this, _plugins)[type];
        }
        /**
         * Iterate through all `use`d plugins.
         *
         */
        iteratePlugins(method) {
          Object.values(__privateGet(this, _plugins)).flat(1).forEach(method);
        }
        /**
         * Uninstall and remove a plugin.
         *
         * @param {object} instance The plugin instance to remove.
         */
        removePlugin(instance) {
          this.log(`Removing plugin ${instance.id}`);
          this.emit("plugin-remove", instance);
          if (instance.uninstall) {
            instance.uninstall();
          }
          const list = __privateGet(this, _plugins)[instance.type];
          const index = list.findIndex((item) => item.id === instance.id);
          if (index !== -1) {
            list.splice(index, 1);
          }
          const state = this.getState();
          const updatedState = {
            plugins: {
              ...state.plugins,
              [instance.id]: void 0
            }
          };
          this.setState(updatedState);
        }
        /**
         * Uninstall all plugins and close down this Uppy instance.
         */
        destroy() {
          this.log(`Closing Uppy instance ${this.opts.id}: removing all files and uninstalling plugins`);
          this.cancelAll();
          __privateGet(this, _storeUnsubscribe).call(this);
          this.iteratePlugins((plugin) => {
            this.removePlugin(plugin);
          });
          if (typeof window !== "undefined" && window.removeEventListener) {
            window.removeEventListener("online", __privateGet(this, _updateOnlineStatus));
            window.removeEventListener("offline", __privateGet(this, _updateOnlineStatus));
          }
        }
        hideInfo() {
          const { info } = this.getState();
          this.setState({ info: info.slice(1) });
          this.emit("info-hidden");
        }
        /**
         * Set info message in `state.info`, so that UI plugins like `Informer`
         * can display the message.
         */
        info(message, type = "info", duration = 3e3) {
          const isComplexMessage = typeof message === "object";
          this.setState({
            info: [
              ...this.getState().info,
              {
                type,
                message: isComplexMessage ? message.message : message,
                details: isComplexMessage ? message.details : null
              }
            ]
          });
          setTimeout(() => this.hideInfo(), duration);
          this.emit("info-visible");
        }
        /**
         * Passes messages to a function, provided in `opts.logger`.
         * If `opts.logger: Uppy.debugLogger` or `opts.debug: true`, logs to the browser console.
         */
        log(message, type) {
          const { logger } = this.opts;
          switch (type) {
            case "error":
              logger.error(message);
              break;
            case "warning":
              logger.warn(message);
              break;
            default:
              logger.debug(message);
              break;
          }
        }
        registerRequestClient(id, client) {
          __privateGet(this, _requestClientById).set(id, client);
        }
        /** @protected */
        getRequestClientForFile(file) {
          if (!("remote" in file && file.remote))
            throw new Error(`Tried to get RequestClient for a non-remote file ${file.id}`);
          const requestClient = __privateGet(this, _requestClientById).get(file.remote.requestClientId);
          if (requestClient == null)
            throw new Error(`requestClientId "${file.remote.requestClientId}" not registered for file "${file.id}"`);
          return requestClient;
        }
        /**
         * Restore an upload by its ID.
         */
        async restore(uploadID) {
          this.log(`Core: Running restored upload "${uploadID}"`);
          const result = await __privateMethod(this, _Uppy_instances, runUpload_fn).call(this, uploadID);
          this.emit("complete", result);
          return result;
        }
        [/* @__PURE__ */ Symbol.for("uppy test: createUpload")](...args) {
          return __privateMethod(this, _Uppy_instances, createUpload_fn).call(this, ...args);
        }
        /**
         * Add data to an upload's result object.
         */
        addResultData(uploadID, data) {
          if (!__privateMethod(this, _Uppy_instances, getUpload_fn).call(this, uploadID)) {
            this.log(`Not setting result for an upload that has been removed: ${uploadID}`);
            return;
          }
          const { currentUploads } = this.getState();
          const currentUpload = {
            ...currentUploads[uploadID],
            result: { ...currentUploads[uploadID].result, ...data }
          };
          this.setState({
            currentUploads: { ...currentUploads, [uploadID]: currentUpload }
          });
        }
        /**
         * Start an upload for all the files that are not currently being uploaded.
         */
        async upload() {
          if (!__privateGet(this, _plugins).uploader?.length) {
            this.log("No uploader type plugins are used", "warning");
          }
          let { files } = this.getState();
          const filesToRetry = __privateMethod(this, _Uppy_instances, getFilesToRetry_fn).call(this);
          if (filesToRetry.length > 0) {
            const retryResult = await __privateMethod(this, _Uppy_instances, doRetryAll_fn).call(this);
            const hasNewFiles = this.getFiles().filter((file) => file.progress.uploadStarted == null).length > 0;
            if (!hasNewFiles) {
              this.emit("complete", retryResult);
              return retryResult;
            }
            ;
            ({ files } = this.getState());
          }
          const onBeforeUploadResult = this.opts.onBeforeUpload(files);
          if (onBeforeUploadResult === false) {
            throw new Error("Not starting the upload because onBeforeUpload returned false");
          }
          if (onBeforeUploadResult && typeof onBeforeUploadResult === "object") {
            files = onBeforeUploadResult;
            this.setState({
              files
            });
          }
          try {
            __privateGet(this, _restricter).validateMinNumberOfFiles(files);
            if (!__privateMethod(this, _Uppy_instances, checkRequiredMetaFields_fn).call(this, files)) {
              throw new RestrictionError(this.i18n("missingRequiredMetaField"));
            }
            const { currentUploads } = this.getState();
            const currentlyUploadingFiles = Object.values(currentUploads).flatMap((curr) => curr.fileIDs);
            const waitingFileIDs = Object.keys(files).filter((fileID) => {
              const file = this.getFile(fileID);
              return file && !file.progress.uploadStarted && !currentlyUploadingFiles.includes(fileID);
            });
            const uploadID = __privateMethod(this, _Uppy_instances, createUpload_fn).call(this, waitingFileIDs);
            const result = await __privateMethod(this, _Uppy_instances, runUpload_fn).call(this, uploadID);
            this.emit("complete", result);
            return result;
          } catch (err) {
            __privateMethod(this, _Uppy_instances, informAndEmit_fn).call(this, [err]);
            throw err;
          }
        }
      };
      _plugins = new WeakMap();
      _restricter = new WeakMap();
      _storeUnsubscribe = new WeakMap();
      _emitter = new WeakMap();
      _preProcessors = new WeakMap();
      _uploaders = new WeakMap();
      _postProcessors = new WeakMap();
      _Uppy_instances = new WeakSet();
      informAndEmit_fn = function(errors) {
        for (const error of errors) {
          if (error.isRestriction) {
            this.emit("restriction-failed", error.file, error);
          } else {
            this.emit("error", error, error.file);
          }
          this.log(error, "warning");
        }
        const userFacingErrors = errors.filter((error) => error.isUserFacing);
        const maxNumToShow = 4;
        const firstErrors = userFacingErrors.slice(0, maxNumToShow);
        const additionalErrors = userFacingErrors.slice(maxNumToShow);
        firstErrors.forEach(({ message, details = "" }) => {
          this.info({ message, details }, "error", this.opts.infoTimeout);
        });
        if (additionalErrors.length > 0) {
          this.info({
            message: this.i18n("additionalRestrictionsFailed", {
              count: additionalErrors.length
            })
          });
        }
      };
      checkRequiredMetaFieldsOnFile_fn = function(file) {
        const { missingFields, error } = __privateGet(this, _restricter).getMissingRequiredMetaFields(file);
        if (missingFields.length > 0) {
          this.setFileState(file.id, {
            missingRequiredMetaFields: missingFields,
            error: error.message
          });
          this.log(error.message);
          this.emit("restriction-failed", file, error);
          return false;
        }
        if (missingFields.length === 0 && file.missingRequiredMetaFields) {
          this.setFileState(file.id, {
            missingRequiredMetaFields: []
          });
        }
        return true;
      };
      checkRequiredMetaFields_fn = function(files) {
        let success = true;
        for (const file of Object.values(files)) {
          if (!__privateMethod(this, _Uppy_instances, checkRequiredMetaFieldsOnFile_fn).call(this, file)) {
            success = false;
          }
        }
        return success;
      };
      assertNewUploadAllowed_fn = function(file) {
        const { allowNewUpload } = this.getState();
        if (allowNewUpload === false) {
          const error = new RestrictionError(this.i18n("noMoreFilesAllowed"), {
            file
          });
          __privateMethod(this, _Uppy_instances, informAndEmit_fn).call(this, [error]);
          throw error;
        }
      };
      /**
       * Create a file state object based on user-provided `addFile()` options.
       */
      transformFile_fn = function(fileDescriptorOrFile) {
        const file = fileDescriptorOrFile instanceof File ? {
          name: fileDescriptorOrFile.name,
          type: fileDescriptorOrFile.type,
          size: fileDescriptorOrFile.size,
          data: fileDescriptorOrFile,
          meta: {},
          isRemote: false,
          source: void 0,
          preview: void 0
        } : fileDescriptorOrFile;
        const fileType = getFileType(file);
        const fileName = getFileName(fileType, file);
        const fileExtension = getFileNameAndExtension(fileName).extension;
        const id = getSafeFileId(file, this.getID());
        const meta = {
          ...file.meta,
          name: fileName,
          type: fileType
        };
        const size = Number.isFinite(file.data.size) ? file.data.size : null;
        return {
          source: file.source || "",
          id,
          name: fileName,
          extension: fileExtension || "",
          meta: {
            ...this.getState().meta,
            ...meta
          },
          type: fileType,
          progress: {
            percentage: 0,
            bytesUploaded: false,
            bytesTotal: size,
            uploadComplete: false,
            uploadStarted: null
          },
          size,
          isGhost: false,
          ...file.isRemote ? {
            isRemote: true,
            remote: file.remote,
            data: file.data
          } : {
            isRemote: false,
            data: file.data
          },
          preview: file.preview
        };
      };
      // Schedule an upload if `autoProceed` is enabled.
      startIfAutoProceed_fn = function() {
        if (this.opts.autoProceed && !this.scheduledAutoProceed) {
          this.scheduledAutoProceed = setTimeout(() => {
            this.scheduledAutoProceed = null;
            this.upload().catch((err) => {
              if (!err.isRestriction) {
                this.log(err.stack || err.message || err);
              }
            });
          }, 4);
        }
      };
      checkAndUpdateFileState_fn = function(filesToAdd) {
        let { files: existingFiles } = this.getState();
        let nextFilesState = { ...existingFiles };
        const validFilesToAdd = [];
        const errors = [];
        for (const fileToAdd of filesToAdd) {
          try {
            let newFile = __privateMethod(this, _Uppy_instances, transformFile_fn).call(this, fileToAdd);
            __privateMethod(this, _Uppy_instances, assertNewUploadAllowed_fn).call(this, newFile);
            const existingFile = existingFiles[newFile.id];
            const isGhost = existingFile?.isGhost;
            if (isGhost && !newFile.isRemote) {
              if (newFile.data == null)
                throw new Error("File data is missing");
              newFile = {
                ...existingFile,
                isGhost: false,
                data: newFile.data
              };
              this.log(`Replaced the blob in the restored ghost file: ${newFile.name}, ${newFile.id}`);
            }
            const onBeforeFileAddedResult = this.opts.onBeforeFileAdded(newFile, nextFilesState);
            existingFiles = this.getState().files;
            nextFilesState = { ...existingFiles, ...nextFilesState };
            if (!onBeforeFileAddedResult && this.checkIfFileAlreadyExists(newFile.id)) {
              throw new RestrictionError(this.i18n("noDuplicates", {
                fileName: newFile.name ?? this.i18n("unnamed")
              }), { file: newFile });
            }
            if (onBeforeFileAddedResult === false && !isGhost) {
              throw new RestrictionError("Cannot add the file because onBeforeFileAdded returned false.", { isUserFacing: false, file: newFile });
            } else if (typeof onBeforeFileAddedResult === "object" && onBeforeFileAddedResult !== null) {
              newFile = onBeforeFileAddedResult;
            }
            __privateGet(this, _restricter).validateSingleFile(newFile);
            nextFilesState[newFile.id] = newFile;
            validFilesToAdd.push(newFile);
          } catch (err) {
            errors.push(err);
          }
        }
        try {
          __privateGet(this, _restricter).validateAggregateRestrictions(Object.values(existingFiles), validFilesToAdd);
        } catch (err) {
          errors.push(err);
          return {
            nextFilesState: existingFiles,
            validFilesToAdd: [],
            errors
          };
        }
        return {
          nextFilesState,
          validFilesToAdd,
          errors
        };
      };
      getFilesToRetry_fn = function() {
        const { files } = this.getState();
        return Object.keys(files).filter((fileId) => {
          const file = files[fileId];
          return file.error && (!file.missingRequiredMetaFields || file.missingRequiredMetaFields.length === 0);
        });
      };
      doRetryAll_fn = async function() {
        const filesToRetry = __privateMethod(this, _Uppy_instances, getFilesToRetry_fn).call(this);
        const updatedFiles = { ...this.getState().files };
        filesToRetry.forEach((fileID) => {
          updatedFiles[fileID] = {
            ...updatedFiles[fileID],
            isPaused: false,
            error: null
          };
        });
        this.setState({
          files: updatedFiles,
          error: null
        });
        this.emit("retry-all", this.getFilesByIds(filesToRetry));
        if (filesToRetry.length === 0) {
          return {
            successful: [],
            failed: []
          };
        }
        const uploadID = __privateMethod(this, _Uppy_instances, createUpload_fn).call(this, filesToRetry, {
          forceAllowNewUpload: true
          // create new upload even if allowNewUpload: false
        });
        return __privateMethod(this, _Uppy_instances, runUpload_fn).call(this, uploadID);
      };
      _handleUploadProgress = new WeakMap();
      updateTotalProgress_fn = function() {
        const totalProgress = __privateMethod(this, _Uppy_instances, calculateTotalProgress_fn).call(this);
        let totalProgressPercent = null;
        if (totalProgress != null) {
          totalProgressPercent = Math.round(totalProgress * 100);
          if (totalProgressPercent > 100)
            totalProgressPercent = 100;
          else if (totalProgressPercent < 0)
            totalProgressPercent = 0;
        }
        this.emit("progress", totalProgressPercent ?? 0);
        this.setState({
          totalProgress: totalProgressPercent ?? 0
        });
      };
      _updateTotalProgressThrottled = new WeakMap();
      calculateTotalProgress_fn = function() {
        const files = this.getFiles();
        const filesInProgress = files.filter((file) => {
          return file.progress.uploadStarted || file.progress.preprocess || file.progress.postprocess;
        });
        if (filesInProgress.length === 0) {
          return 0;
        }
        if (filesInProgress.every((file) => file.progress.uploadComplete)) {
          return 1;
        }
        const isSizedFile = (file) => file.progress.bytesTotal != null && file.progress.bytesTotal !== 0;
        const sizedFilesInProgress = filesInProgress.filter(isSizedFile);
        const unsizedFilesInProgress = filesInProgress.filter((file) => !isSizedFile(file));
        if (sizedFilesInProgress.every((file) => file.progress.uploadComplete) && unsizedFilesInProgress.length > 0 && !unsizedFilesInProgress.every((file) => file.progress.uploadComplete)) {
          return null;
        }
        const totalFilesSize = sizedFilesInProgress.reduce((acc, file) => acc + (file.progress.bytesTotal ?? 0), 0);
        const totalUploadedSize = sizedFilesInProgress.reduce((acc, file) => acc + (file.progress.bytesUploaded || 0), 0);
        return totalFilesSize === 0 ? 0 : totalUploadedSize / totalFilesSize;
      };
      /**
       * Registers listeners for all global actions, like:
       * `error`, `file-removed`, `upload-progress`
       */
      addListeners_fn = function() {
        const errorHandler = (error, file, response) => {
          let errorMsg = error.message || "Unknown error";
          if (error.details) {
            errorMsg += ` ${error.details}`;
          }
          this.setState({ error: errorMsg });
          if (file != null && file.id in this.getState().files) {
            this.setFileState(file.id, {
              error: errorMsg,
              response
            });
          }
        };
        this.on("error", errorHandler);
        this.on("upload-error", (file, error, response) => {
          errorHandler(error, file, response);
          if (typeof error === "object" && error.message) {
            this.log(error.message, "error");
            const newError = new Error(this.i18n("failedToUpload", { file: file?.name ?? "" }));
            newError.isUserFacing = true;
            newError.details = error.message;
            if (error.details) {
              newError.details += ` ${error.details}`;
            }
            __privateMethod(this, _Uppy_instances, informAndEmit_fn).call(this, [newError]);
          } else {
            __privateMethod(this, _Uppy_instances, informAndEmit_fn).call(this, [error]);
          }
        });
        let uploadStalledWarningRecentlyEmitted = null;
        this.on("upload-stalled", (error, files) => {
          const { message } = error;
          const details = files.map((file) => file.meta.name).join(", ");
          if (!uploadStalledWarningRecentlyEmitted) {
            this.info({ message, details }, "warning", this.opts.infoTimeout);
            uploadStalledWarningRecentlyEmitted = setTimeout(() => {
              uploadStalledWarningRecentlyEmitted = null;
            }, this.opts.infoTimeout);
          }
          this.log(`${message} ${details}`.trim(), "warning");
        });
        this.on("upload", () => {
          this.setState({ error: null });
        });
        const onUploadStarted = (files) => {
          const filesFiltered = files.filter((file) => {
            const exists = file != null && this.getFile(file.id);
            if (!exists)
              this.log(`Not setting progress for a file that has been removed: ${file?.id}`);
            return exists;
          });
          const filesState = Object.fromEntries(filesFiltered.map((file) => [
            file.id,
            {
              progress: {
                uploadStarted: Date.now(),
                uploadComplete: false,
                bytesUploaded: 0,
                bytesTotal: file.size
              }
            }
          ]));
          this.patchFilesState(filesState);
        };
        this.on("upload-start", onUploadStarted);
        this.on("upload-progress", __privateGet(this, _handleUploadProgress));
        this.on("upload-success", (file, uploadResp) => {
          if (file == null || !this.getFile(file.id)) {
            this.log(`Not setting progress for a file that has been removed: ${file?.id}`);
            return;
          }
          const currentProgress = this.getFile(file.id).progress;
          const needsPostProcessing = __privateGet(this, _postProcessors).size > 0;
          this.setFileState(file.id, {
            progress: {
              ...currentProgress,
              postprocess: needsPostProcessing ? {
                mode: "indeterminate"
              } : void 0,
              uploadComplete: true,
              ...!needsPostProcessing && { complete: true },
              percentage: 100,
              bytesUploaded: currentProgress.bytesTotal
            },
            response: uploadResp,
            uploadURL: uploadResp.uploadURL,
            isPaused: false
          });
          if (file.size == null) {
            this.setFileState(file.id, {
              size: uploadResp.bytesUploaded || currentProgress.bytesTotal
            });
          }
          __privateGet(this, _updateTotalProgressThrottled).call(this);
        });
        this.on("preprocess-progress", (file, progress) => {
          if (file == null || !this.getFile(file.id)) {
            this.log(`Not setting progress for a file that has been removed: ${file?.id}`);
            return;
          }
          this.setFileState(file.id, {
            progress: { ...this.getFile(file.id).progress, preprocess: progress }
          });
        });
        this.on("preprocess-complete", (file) => {
          if (file == null || !this.getFile(file.id)) {
            this.log(`Not setting progress for a file that has been removed: ${file?.id}`);
            return;
          }
          const files = { ...this.getState().files };
          files[file.id] = {
            ...files[file.id],
            progress: { ...files[file.id].progress }
          };
          delete files[file.id].progress.preprocess;
          this.setState({ files });
        });
        this.on("postprocess-progress", (file, progress) => {
          if (file == null || !this.getFile(file.id)) {
            this.log(`Not setting progress for a file that has been removed: ${file?.id}`);
            return;
          }
          this.setFileState(file.id, {
            progress: {
              ...this.getState().files[file.id].progress,
              postprocess: progress
            }
          });
        });
        this.on("postprocess-complete", (fileIn) => {
          const file = fileIn && this.getFile(fileIn.id);
          if (file == null) {
            this.log(`Not setting progress for a file that has been removed: ${fileIn?.id}`);
            return;
          }
          const { postprocess: _deleted, ...newProgress } = file.progress;
          this.patchFilesState({
            [file.id]: {
              progress: {
                ...newProgress,
                complete: true
              }
            }
          });
        });
        this.on("restored", () => {
          __privateGet(this, _updateTotalProgressThrottled).call(this);
        });
        this.on("dashboard:file-edit-complete", (file) => {
          if (file) {
            __privateMethod(this, _Uppy_instances, checkRequiredMetaFieldsOnFile_fn).call(this, file);
          }
        });
        if (typeof window !== "undefined" && window.addEventListener) {
          window.addEventListener("online", __privateGet(this, _updateOnlineStatus));
          window.addEventListener("offline", __privateGet(this, _updateOnlineStatus));
          setTimeout(__privateGet(this, _updateOnlineStatus), 3e3);
        }
      };
      _updateOnlineStatus = new WeakMap();
      _requestClientById = new WeakMap();
      /**
       * Create an upload for a bunch of files.
       *
       */
      createUpload_fn = function(fileIDs, opts = {}) {
        const { forceAllowNewUpload = false } = opts;
        const { allowNewUpload, currentUploads } = this.getState();
        if (!allowNewUpload && !forceAllowNewUpload) {
          throw new Error("Cannot create a new upload: already uploading.");
        }
        const uploadID = nanoid();
        this.emit("upload", uploadID, this.getFilesByIds(fileIDs));
        this.setState({
          allowNewUpload: this.opts.allowMultipleUploadBatches !== false && this.opts.allowMultipleUploads !== false,
          currentUploads: {
            ...currentUploads,
            [uploadID]: {
              fileIDs,
              step: 0,
              result: {}
            }
          }
        });
        return uploadID;
      };
      getUpload_fn = function(uploadID) {
        const { currentUploads } = this.getState();
        return currentUploads[uploadID];
      };
      /**
       * Remove an upload, eg. if it has been canceled or completed.
       *
       */
      removeUpload_fn = function(uploadID) {
        const { [uploadID]: _deleted, ...currentUploads } = this.getState().currentUploads;
        this.setState({
          currentUploads
        });
      };
      runUpload_fn = async function(uploadID) {
        const getCurrentUpload = () => {
          const { currentUploads } = this.getState();
          return currentUploads[uploadID];
        };
        let currentUpload = getCurrentUpload();
        if (!currentUpload) {
          throw new Error("Nonexistent upload");
        }
        const steps = [
          ...__privateGet(this, _preProcessors),
          ...__privateGet(this, _uploaders),
          ...__privateGet(this, _postProcessors)
        ];
        try {
          for (let step = currentUpload.step || 0; step < steps.length; step++) {
            const fn = steps[step];
            this.setState({
              currentUploads: {
                ...this.getState().currentUploads,
                [uploadID]: {
                  ...currentUpload,
                  step
                }
              }
            });
            const { fileIDs } = currentUpload;
            await fn(fileIDs, uploadID);
            currentUpload = getCurrentUpload();
            if (!currentUpload) {
              break;
            }
          }
        } catch (err) {
          __privateMethod(this, _Uppy_instances, removeUpload_fn).call(this, uploadID);
          throw err;
        }
        if (currentUpload) {
          currentUpload.fileIDs.forEach((fileID) => {
            const file = this.getFile(fileID);
            if (file?.progress.postprocess) {
              this.emit("postprocess-complete", file);
            }
          });
          const files = currentUpload.fileIDs.map((fileID) => this.getFile(fileID));
          const successful = files.filter((file) => !file.error);
          const failed = files.filter((file) => file.error);
          this.addResultData(uploadID, { successful, failed, uploadID });
          currentUpload = getCurrentUpload();
        }
        let result;
        if (currentUpload) {
          result = currentUpload.result;
          __privateMethod(this, _Uppy_instances, removeUpload_fn).call(this, uploadID);
        }
        if (result == null) {
          this.log(`Not setting result for an upload that has been removed: ${uploadID}`);
          result = {
            successful: [],
            failed: [],
            uploadID
          };
        }
        return result;
      };
      __publicField(_Uppy, "VERSION", package_default2.version);
      Uppy = _Uppy;
      Uppy_default = Uppy;
    }
  });

  // node_modules/@uppy/core/lib/index.js
  var init_lib3 = __esm({
    "node_modules/@uppy/core/lib/index.js"() {
      init_BasePlugin();
      init_EventManager();
      init_Uppy();
    }
  });

  // node_modules/tus-js-client/lib.esm/error.js
  function _typeof(o) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
      return typeof o2;
    } : function(o2) {
      return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
    }, _typeof(o);
  }
  function _defineProperties(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
    }
  }
  function _createClass(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    Object.defineProperty(Constructor, "prototype", { writable: false });
    return Constructor;
  }
  function _toPropertyKey(t) {
    var i = _toPrimitive(t, "string");
    return "symbol" == _typeof(i) ? i : i + "";
  }
  function _toPrimitive(t, r) {
    if ("object" != _typeof(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != _typeof(i)) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function _callSuper(t, o, e) {
    return o = _getPrototypeOf(o), _possibleConstructorReturn(t, _isNativeReflectConstruct() ? Reflect.construct(o, e || [], _getPrototypeOf(t).constructor) : o.apply(t, e));
  }
  function _possibleConstructorReturn(self2, call) {
    if (call && (_typeof(call) === "object" || typeof call === "function")) {
      return call;
    } else if (call !== void 0) {
      throw new TypeError("Derived constructors may only return object or undefined");
    }
    return _assertThisInitialized(self2);
  }
  function _assertThisInitialized(self2) {
    if (self2 === void 0) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self2;
  }
  function _inherits(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } });
    Object.defineProperty(subClass, "prototype", { writable: false });
    if (superClass) _setPrototypeOf(subClass, superClass);
  }
  function _wrapNativeSuper(Class) {
    var _cache = typeof Map === "function" ? /* @__PURE__ */ new Map() : void 0;
    _wrapNativeSuper = function _wrapNativeSuper2(Class2) {
      if (Class2 === null || !_isNativeFunction(Class2)) return Class2;
      if (typeof Class2 !== "function") {
        throw new TypeError("Super expression must either be null or a function");
      }
      if (typeof _cache !== "undefined") {
        if (_cache.has(Class2)) return _cache.get(Class2);
        _cache.set(Class2, Wrapper);
      }
      function Wrapper() {
        return _construct(Class2, arguments, _getPrototypeOf(this).constructor);
      }
      Wrapper.prototype = Object.create(Class2.prototype, { constructor: { value: Wrapper, enumerable: false, writable: true, configurable: true } });
      return _setPrototypeOf(Wrapper, Class2);
    };
    return _wrapNativeSuper(Class);
  }
  function _construct(t, e, r) {
    if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
    var o = [null];
    o.push.apply(o, e);
    var p = new (t.bind.apply(t, o))();
    return r && _setPrototypeOf(p, r.prototype), p;
  }
  function _isNativeReflectConstruct() {
    try {
      var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (t2) {
    }
    return (_isNativeReflectConstruct = function _isNativeReflectConstruct3() {
      return !!t;
    })();
  }
  function _isNativeFunction(fn) {
    try {
      return Function.toString.call(fn).indexOf("[native code]") !== -1;
    } catch (e) {
      return typeof fn === "function";
    }
  }
  function _setPrototypeOf(o, p) {
    _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf3(o2, p2) {
      o2.__proto__ = p2;
      return o2;
    };
    return _setPrototypeOf(o, p);
  }
  function _getPrototypeOf(o) {
    _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf3(o2) {
      return o2.__proto__ || Object.getPrototypeOf(o2);
    };
    return _getPrototypeOf(o);
  }
  var DetailedError, error_default;
  var init_error = __esm({
    "node_modules/tus-js-client/lib.esm/error.js"() {
      DetailedError = /* @__PURE__ */ (function(_Error) {
        function DetailedError2(message) {
          var _this;
          var causingErr = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
          var req = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : null;
          var res = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : null;
          _classCallCheck(this, DetailedError2);
          _this = _callSuper(this, DetailedError2, [message]);
          _this.originalRequest = req;
          _this.originalResponse = res;
          _this.causingError = causingErr;
          if (causingErr != null) {
            message += ", caused by ".concat(causingErr.toString());
          }
          if (req != null) {
            var requestId = req.getHeader("X-Request-ID") || "n/a";
            var method = req.getMethod();
            var url = req.getURL();
            var status = res ? res.getStatus() : "n/a";
            var body = res ? res.getBody() || "" : "n/a";
            message += ", originated from request (method: ".concat(method, ", url: ").concat(url, ", response code: ").concat(status, ", response text: ").concat(body, ", request id: ").concat(requestId, ")");
          }
          _this.message = message;
          return _this;
        }
        _inherits(DetailedError2, _Error);
        return _createClass(DetailedError2);
      })(/* @__PURE__ */ _wrapNativeSuper(Error));
      error_default = DetailedError;
    }
  });

  // node_modules/tus-js-client/lib.esm/logger.js
  function log(msg) {
    if (!isEnabled) return;
    console.log(msg);
  }
  var isEnabled;
  var init_logger = __esm({
    "node_modules/tus-js-client/lib.esm/logger.js"() {
      isEnabled = false;
    }
  });

  // node_modules/tus-js-client/lib.esm/noopUrlStorage.js
  function _typeof2(o) {
    "@babel/helpers - typeof";
    return _typeof2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
      return typeof o2;
    } : function(o2) {
      return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
    }, _typeof2(o);
  }
  function _classCallCheck2(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function _defineProperties2(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, _toPropertyKey2(descriptor.key), descriptor);
    }
  }
  function _createClass2(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties2(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties2(Constructor, staticProps);
    Object.defineProperty(Constructor, "prototype", { writable: false });
    return Constructor;
  }
  function _toPropertyKey2(t) {
    var i = _toPrimitive2(t, "string");
    return "symbol" == _typeof2(i) ? i : i + "";
  }
  function _toPrimitive2(t, r) {
    if ("object" != _typeof2(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != _typeof2(i)) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  var NoopUrlStorage;
  var init_noopUrlStorage = __esm({
    "node_modules/tus-js-client/lib.esm/noopUrlStorage.js"() {
      NoopUrlStorage = /* @__PURE__ */ (function() {
        function NoopUrlStorage2() {
          _classCallCheck2(this, NoopUrlStorage2);
        }
        return _createClass2(NoopUrlStorage2, [{
          key: "listAllUploads",
          value: function listAllUploads() {
            return Promise.resolve([]);
          }
        }, {
          key: "findUploadsByFingerprint",
          value: function findUploadsByFingerprint(_fingerprint) {
            return Promise.resolve([]);
          }
        }, {
          key: "removeUpload",
          value: function removeUpload(_urlStorageKey) {
            return Promise.resolve();
          }
        }, {
          key: "addUpload",
          value: function addUpload(_fingerprint, _upload) {
            return Promise.resolve(null);
          }
        }]);
      })();
    }
  });

  // node_modules/js-base64/base64.mjs
  var version, VERSION, _hasBuffer, _TD, _TE, b64ch, b64chs, b64tab, b64re, _fromCC, _U8Afrom, _mkUriSafe, _tidyB64, btoaPolyfill, _btoa, _fromUint8Array, fromUint8Array, cb_utob, re_utob, utob, _encode, encode, encodeURI, re_btou, cb_btou, btou, atobPolyfill, _atob, _toUint8Array, toUint8Array, _decode, _unURI, decode, isValid, _noEnum, extendString, extendUint8Array, extendBuiltins, gBase64;
  var init_base64 = __esm({
    "node_modules/js-base64/base64.mjs"() {
      version = "3.7.8";
      VERSION = version;
      _hasBuffer = typeof Buffer === "function";
      _TD = typeof TextDecoder === "function" ? new TextDecoder() : void 0;
      _TE = typeof TextEncoder === "function" ? new TextEncoder() : void 0;
      b64ch = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
      b64chs = Array.prototype.slice.call(b64ch);
      b64tab = ((a) => {
        let tab = {};
        a.forEach((c, i) => tab[c] = i);
        return tab;
      })(b64chs);
      b64re = /^(?:[A-Za-z\d+\/]{4})*?(?:[A-Za-z\d+\/]{2}(?:==)?|[A-Za-z\d+\/]{3}=?)?$/;
      _fromCC = String.fromCharCode.bind(String);
      _U8Afrom = typeof Uint8Array.from === "function" ? Uint8Array.from.bind(Uint8Array) : (it) => new Uint8Array(Array.prototype.slice.call(it, 0));
      _mkUriSafe = (src) => src.replace(/=/g, "").replace(/[+\/]/g, (m0) => m0 == "+" ? "-" : "_");
      _tidyB64 = (s) => s.replace(/[^A-Za-z0-9\+\/]/g, "");
      btoaPolyfill = (bin) => {
        let u32, c0, c1, c2, asc = "";
        const pad2 = bin.length % 3;
        for (let i = 0; i < bin.length; ) {
          if ((c0 = bin.charCodeAt(i++)) > 255 || (c1 = bin.charCodeAt(i++)) > 255 || (c2 = bin.charCodeAt(i++)) > 255)
            throw new TypeError("invalid character found");
          u32 = c0 << 16 | c1 << 8 | c2;
          asc += b64chs[u32 >> 18 & 63] + b64chs[u32 >> 12 & 63] + b64chs[u32 >> 6 & 63] + b64chs[u32 & 63];
        }
        return pad2 ? asc.slice(0, pad2 - 3) + "===".substring(pad2) : asc;
      };
      _btoa = typeof btoa === "function" ? (bin) => btoa(bin) : _hasBuffer ? (bin) => Buffer.from(bin, "binary").toString("base64") : btoaPolyfill;
      _fromUint8Array = _hasBuffer ? (u8a) => Buffer.from(u8a).toString("base64") : (u8a) => {
        const maxargs = 4096;
        let strs = [];
        for (let i = 0, l = u8a.length; i < l; i += maxargs) {
          strs.push(_fromCC.apply(null, u8a.subarray(i, i + maxargs)));
        }
        return _btoa(strs.join(""));
      };
      fromUint8Array = (u8a, urlsafe = false) => urlsafe ? _mkUriSafe(_fromUint8Array(u8a)) : _fromUint8Array(u8a);
      cb_utob = (c) => {
        if (c.length < 2) {
          var cc = c.charCodeAt(0);
          return cc < 128 ? c : cc < 2048 ? _fromCC(192 | cc >>> 6) + _fromCC(128 | cc & 63) : _fromCC(224 | cc >>> 12 & 15) + _fromCC(128 | cc >>> 6 & 63) + _fromCC(128 | cc & 63);
        } else {
          var cc = 65536 + (c.charCodeAt(0) - 55296) * 1024 + (c.charCodeAt(1) - 56320);
          return _fromCC(240 | cc >>> 18 & 7) + _fromCC(128 | cc >>> 12 & 63) + _fromCC(128 | cc >>> 6 & 63) + _fromCC(128 | cc & 63);
        }
      };
      re_utob = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g;
      utob = (u) => u.replace(re_utob, cb_utob);
      _encode = _hasBuffer ? (s) => Buffer.from(s, "utf8").toString("base64") : _TE ? (s) => _fromUint8Array(_TE.encode(s)) : (s) => _btoa(utob(s));
      encode = (src, urlsafe = false) => urlsafe ? _mkUriSafe(_encode(src)) : _encode(src);
      encodeURI = (src) => encode(src, true);
      re_btou = /[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g;
      cb_btou = (cccc) => {
        switch (cccc.length) {
          case 4:
            var cp = (7 & cccc.charCodeAt(0)) << 18 | (63 & cccc.charCodeAt(1)) << 12 | (63 & cccc.charCodeAt(2)) << 6 | 63 & cccc.charCodeAt(3), offset = cp - 65536;
            return _fromCC((offset >>> 10) + 55296) + _fromCC((offset & 1023) + 56320);
          case 3:
            return _fromCC((15 & cccc.charCodeAt(0)) << 12 | (63 & cccc.charCodeAt(1)) << 6 | 63 & cccc.charCodeAt(2));
          default:
            return _fromCC((31 & cccc.charCodeAt(0)) << 6 | 63 & cccc.charCodeAt(1));
        }
      };
      btou = (b) => b.replace(re_btou, cb_btou);
      atobPolyfill = (asc) => {
        asc = asc.replace(/\s+/g, "");
        if (!b64re.test(asc))
          throw new TypeError("malformed base64.");
        asc += "==".slice(2 - (asc.length & 3));
        let u24, r1, r2;
        let binArray = [];
        for (let i = 0; i < asc.length; ) {
          u24 = b64tab[asc.charAt(i++)] << 18 | b64tab[asc.charAt(i++)] << 12 | (r1 = b64tab[asc.charAt(i++)]) << 6 | (r2 = b64tab[asc.charAt(i++)]);
          if (r1 === 64) {
            binArray.push(_fromCC(u24 >> 16 & 255));
          } else if (r2 === 64) {
            binArray.push(_fromCC(u24 >> 16 & 255, u24 >> 8 & 255));
          } else {
            binArray.push(_fromCC(u24 >> 16 & 255, u24 >> 8 & 255, u24 & 255));
          }
        }
        return binArray.join("");
      };
      _atob = typeof atob === "function" ? (asc) => atob(_tidyB64(asc)) : _hasBuffer ? (asc) => Buffer.from(asc, "base64").toString("binary") : atobPolyfill;
      _toUint8Array = _hasBuffer ? (a) => _U8Afrom(Buffer.from(a, "base64")) : (a) => _U8Afrom(_atob(a).split("").map((c) => c.charCodeAt(0)));
      toUint8Array = (a) => _toUint8Array(_unURI(a));
      _decode = _hasBuffer ? (a) => Buffer.from(a, "base64").toString("utf8") : _TD ? (a) => _TD.decode(_toUint8Array(a)) : (a) => btou(_atob(a));
      _unURI = (a) => _tidyB64(a.replace(/[-_]/g, (m0) => m0 == "-" ? "+" : "/"));
      decode = (src) => _decode(_unURI(src));
      isValid = (src) => {
        if (typeof src !== "string")
          return false;
        const s = src.replace(/\s+/g, "").replace(/={0,2}$/, "");
        return !/[^\s0-9a-zA-Z\+/]/.test(s) || !/[^\s0-9a-zA-Z\-_]/.test(s);
      };
      _noEnum = (v) => {
        return {
          value: v,
          enumerable: false,
          writable: true,
          configurable: true
        };
      };
      extendString = function() {
        const _add = (name, body) => Object.defineProperty(String.prototype, name, _noEnum(body));
        _add("fromBase64", function() {
          return decode(this);
        });
        _add("toBase64", function(urlsafe) {
          return encode(this, urlsafe);
        });
        _add("toBase64URI", function() {
          return encode(this, true);
        });
        _add("toBase64URL", function() {
          return encode(this, true);
        });
        _add("toUint8Array", function() {
          return toUint8Array(this);
        });
      };
      extendUint8Array = function() {
        const _add = (name, body) => Object.defineProperty(Uint8Array.prototype, name, _noEnum(body));
        _add("toBase64", function(urlsafe) {
          return fromUint8Array(this, urlsafe);
        });
        _add("toBase64URI", function() {
          return fromUint8Array(this, true);
        });
        _add("toBase64URL", function() {
          return fromUint8Array(this, true);
        });
      };
      extendBuiltins = () => {
        extendString();
        extendUint8Array();
      };
      gBase64 = {
        version,
        VERSION,
        atob: _atob,
        atobPolyfill,
        btoa: _btoa,
        btoaPolyfill,
        fromBase64: decode,
        toBase64: encode,
        encode,
        encodeURI,
        encodeURL: encodeURI,
        utob,
        btou,
        decode,
        isValid,
        fromUint8Array,
        toUint8Array,
        extendString,
        extendUint8Array,
        extendBuiltins
      };
    }
  });

  // node_modules/requires-port/index.js
  var require_requires_port = __commonJS({
    "node_modules/requires-port/index.js"(exports, module) {
      "use strict";
      module.exports = function required(port, protocol) {
        protocol = protocol.split(":")[0];
        port = +port;
        if (!port) return false;
        switch (protocol) {
          case "http":
          case "ws":
            return port !== 80;
          case "https":
          case "wss":
            return port !== 443;
          case "ftp":
            return port !== 21;
          case "gopher":
            return port !== 70;
          case "file":
            return false;
        }
        return port !== 0;
      };
    }
  });

  // node_modules/querystringify/index.js
  var require_querystringify = __commonJS({
    "node_modules/querystringify/index.js"(exports) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var undef;
      function decode2(input) {
        try {
          return decodeURIComponent(input.replace(/\+/g, " "));
        } catch (e) {
          return null;
        }
      }
      function encode2(input) {
        try {
          return encodeURIComponent(input);
        } catch (e) {
          return null;
        }
      }
      function querystring(query) {
        var parser = /([^=?#&]+)=?([^&]*)/g, result = {}, part;
        while (part = parser.exec(query)) {
          var key = decode2(part[1]), value = decode2(part[2]);
          if (key === null || value === null || key in result) continue;
          result[key] = value;
        }
        return result;
      }
      function querystringify(obj, prefix) {
        prefix = prefix || "";
        var pairs = [], value, key;
        if ("string" !== typeof prefix) prefix = "?";
        for (key in obj) {
          if (has.call(obj, key)) {
            value = obj[key];
            if (!value && (value === null || value === undef || isNaN(value))) {
              value = "";
            }
            key = encode2(key);
            value = encode2(value);
            if (key === null || value === null) continue;
            pairs.push(key + "=" + value);
          }
        }
        return pairs.length ? prefix + pairs.join("&") : "";
      }
      exports.stringify = querystringify;
      exports.parse = querystring;
    }
  });

  // node_modules/url-parse/index.js
  var require_url_parse = __commonJS({
    "node_modules/url-parse/index.js"(exports, module) {
      "use strict";
      var required = require_requires_port();
      var qs = require_querystringify();
      var controlOrWhitespace = /^[\x00-\x20\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]+/;
      var CRHTLF = /[\n\r\t]/g;
      var slashes = /^[A-Za-z][A-Za-z0-9+-.]*:\/\//;
      var port = /:\d+$/;
      var protocolre = /^([a-z][a-z0-9.+-]*:)?(\/\/)?([\\/]+)?([\S\s]*)/i;
      var windowsDriveLetter = /^[a-zA-Z]:/;
      function trimLeft(str) {
        return (str ? str : "").toString().replace(controlOrWhitespace, "");
      }
      var rules = [
        ["#", "hash"],
        // Extract from the back.
        ["?", "query"],
        // Extract from the back.
        function sanitize(address, url) {
          return isSpecial(url.protocol) ? address.replace(/\\/g, "/") : address;
        },
        ["/", "pathname"],
        // Extract from the back.
        ["@", "auth", 1],
        // Extract from the front.
        [NaN, "host", void 0, 1, 1],
        // Set left over value.
        [/:(\d*)$/, "port", void 0, 1],
        // RegExp the back.
        [NaN, "hostname", void 0, 1, 1]
        // Set left over.
      ];
      var ignore = { hash: 1, query: 1 };
      function lolcation(loc) {
        var globalVar;
        if (typeof window !== "undefined") globalVar = window;
        else if (typeof global !== "undefined") globalVar = global;
        else if (typeof self !== "undefined") globalVar = self;
        else globalVar = {};
        var location = globalVar.location || {};
        loc = loc || location;
        var finaldestination = {}, type = typeof loc, key;
        if ("blob:" === loc.protocol) {
          finaldestination = new Url(unescape(loc.pathname), {});
        } else if ("string" === type) {
          finaldestination = new Url(loc, {});
          for (key in ignore) delete finaldestination[key];
        } else if ("object" === type) {
          for (key in loc) {
            if (key in ignore) continue;
            finaldestination[key] = loc[key];
          }
          if (finaldestination.slashes === void 0) {
            finaldestination.slashes = slashes.test(loc.href);
          }
        }
        return finaldestination;
      }
      function isSpecial(scheme) {
        return scheme === "file:" || scheme === "ftp:" || scheme === "http:" || scheme === "https:" || scheme === "ws:" || scheme === "wss:";
      }
      function extractProtocol(address, location) {
        address = trimLeft(address);
        address = address.replace(CRHTLF, "");
        location = location || {};
        var match2 = protocolre.exec(address);
        var protocol = match2[1] ? match2[1].toLowerCase() : "";
        var forwardSlashes = !!match2[2];
        var otherSlashes = !!match2[3];
        var slashesCount = 0;
        var rest;
        if (forwardSlashes) {
          if (otherSlashes) {
            rest = match2[2] + match2[3] + match2[4];
            slashesCount = match2[2].length + match2[3].length;
          } else {
            rest = match2[2] + match2[4];
            slashesCount = match2[2].length;
          }
        } else {
          if (otherSlashes) {
            rest = match2[3] + match2[4];
            slashesCount = match2[3].length;
          } else {
            rest = match2[4];
          }
        }
        if (protocol === "file:") {
          if (slashesCount >= 2) {
            rest = rest.slice(2);
          }
        } else if (isSpecial(protocol)) {
          rest = match2[4];
        } else if (protocol) {
          if (forwardSlashes) {
            rest = rest.slice(2);
          }
        } else if (slashesCount >= 2 && isSpecial(location.protocol)) {
          rest = match2[4];
        }
        return {
          protocol,
          slashes: forwardSlashes || isSpecial(protocol),
          slashesCount,
          rest
        };
      }
      function resolve(relative, base) {
        if (relative === "") return base;
        var path = (base || "/").split("/").slice(0, -1).concat(relative.split("/")), i = path.length, last = path[i - 1], unshift = false, up = 0;
        while (i--) {
          if (path[i] === ".") {
            path.splice(i, 1);
          } else if (path[i] === "..") {
            path.splice(i, 1);
            up++;
          } else if (up) {
            if (i === 0) unshift = true;
            path.splice(i, 1);
            up--;
          }
        }
        if (unshift) path.unshift("");
        if (last === "." || last === "..") path.push("");
        return path.join("/");
      }
      function Url(address, location, parser) {
        address = trimLeft(address);
        address = address.replace(CRHTLF, "");
        if (!(this instanceof Url)) {
          return new Url(address, location, parser);
        }
        var relative, extracted, parse, instruction, index, key, instructions = rules.slice(), type = typeof location, url = this, i = 0;
        if ("object" !== type && "string" !== type) {
          parser = location;
          location = null;
        }
        if (parser && "function" !== typeof parser) parser = qs.parse;
        location = lolcation(location);
        extracted = extractProtocol(address || "", location);
        relative = !extracted.protocol && !extracted.slashes;
        url.slashes = extracted.slashes || relative && location.slashes;
        url.protocol = extracted.protocol || location.protocol || "";
        address = extracted.rest;
        if (extracted.protocol === "file:" && (extracted.slashesCount !== 2 || windowsDriveLetter.test(address)) || !extracted.slashes && (extracted.protocol || extracted.slashesCount < 2 || !isSpecial(url.protocol))) {
          instructions[3] = [/(.*)/, "pathname"];
        }
        for (; i < instructions.length; i++) {
          instruction = instructions[i];
          if (typeof instruction === "function") {
            address = instruction(address, url);
            continue;
          }
          parse = instruction[0];
          key = instruction[1];
          if (parse !== parse) {
            url[key] = address;
          } else if ("string" === typeof parse) {
            index = parse === "@" ? address.lastIndexOf(parse) : address.indexOf(parse);
            if (~index) {
              if ("number" === typeof instruction[2]) {
                url[key] = address.slice(0, index);
                address = address.slice(index + instruction[2]);
              } else {
                url[key] = address.slice(index);
                address = address.slice(0, index);
              }
            }
          } else if (index = parse.exec(address)) {
            url[key] = index[1];
            address = address.slice(0, index.index);
          }
          url[key] = url[key] || (relative && instruction[3] ? location[key] || "" : "");
          if (instruction[4]) url[key] = url[key].toLowerCase();
        }
        if (parser) url.query = parser(url.query);
        if (relative && location.slashes && url.pathname.charAt(0) !== "/" && (url.pathname !== "" || location.pathname !== "")) {
          url.pathname = resolve(url.pathname, location.pathname);
        }
        if (url.pathname.charAt(0) !== "/" && isSpecial(url.protocol)) {
          url.pathname = "/" + url.pathname;
        }
        if (!required(url.port, url.protocol)) {
          url.host = url.hostname;
          url.port = "";
        }
        url.username = url.password = "";
        if (url.auth) {
          index = url.auth.indexOf(":");
          if (~index) {
            url.username = url.auth.slice(0, index);
            url.username = encodeURIComponent(decodeURIComponent(url.username));
            url.password = url.auth.slice(index + 1);
            url.password = encodeURIComponent(decodeURIComponent(url.password));
          } else {
            url.username = encodeURIComponent(decodeURIComponent(url.auth));
          }
          url.auth = url.password ? url.username + ":" + url.password : url.username;
        }
        url.origin = url.protocol !== "file:" && isSpecial(url.protocol) && url.host ? url.protocol + "//" + url.host : "null";
        url.href = url.toString();
      }
      function set(part, value, fn) {
        var url = this;
        switch (part) {
          case "query":
            if ("string" === typeof value && value.length) {
              value = (fn || qs.parse)(value);
            }
            url[part] = value;
            break;
          case "port":
            url[part] = value;
            if (!required(value, url.protocol)) {
              url.host = url.hostname;
              url[part] = "";
            } else if (value) {
              url.host = url.hostname + ":" + value;
            }
            break;
          case "hostname":
            url[part] = value;
            if (url.port) value += ":" + url.port;
            url.host = value;
            break;
          case "host":
            url[part] = value;
            if (port.test(value)) {
              value = value.split(":");
              url.port = value.pop();
              url.hostname = value.join(":");
            } else {
              url.hostname = value;
              url.port = "";
            }
            break;
          case "protocol":
            url.protocol = value.toLowerCase();
            url.slashes = !fn;
            break;
          case "pathname":
          case "hash":
            if (value) {
              var char = part === "pathname" ? "/" : "#";
              url[part] = value.charAt(0) !== char ? char + value : value;
            } else {
              url[part] = value;
            }
            break;
          case "username":
          case "password":
            url[part] = encodeURIComponent(value);
            break;
          case "auth":
            var index = value.indexOf(":");
            if (~index) {
              url.username = value.slice(0, index);
              url.username = encodeURIComponent(decodeURIComponent(url.username));
              url.password = value.slice(index + 1);
              url.password = encodeURIComponent(decodeURIComponent(url.password));
            } else {
              url.username = encodeURIComponent(decodeURIComponent(value));
            }
        }
        for (var i = 0; i < rules.length; i++) {
          var ins = rules[i];
          if (ins[4]) url[ins[1]] = url[ins[1]].toLowerCase();
        }
        url.auth = url.password ? url.username + ":" + url.password : url.username;
        url.origin = url.protocol !== "file:" && isSpecial(url.protocol) && url.host ? url.protocol + "//" + url.host : "null";
        url.href = url.toString();
        return url;
      }
      function toString(stringify) {
        if (!stringify || "function" !== typeof stringify) stringify = qs.stringify;
        var query, url = this, host = url.host, protocol = url.protocol;
        if (protocol && protocol.charAt(protocol.length - 1) !== ":") protocol += ":";
        var result = protocol + (url.protocol && url.slashes || isSpecial(url.protocol) ? "//" : "");
        if (url.username) {
          result += url.username;
          if (url.password) result += ":" + url.password;
          result += "@";
        } else if (url.password) {
          result += ":" + url.password;
          result += "@";
        } else if (url.protocol !== "file:" && isSpecial(url.protocol) && !host && url.pathname !== "/") {
          result += "@";
        }
        if (host[host.length - 1] === ":" || port.test(url.hostname) && !url.port) {
          host += ":";
        }
        result += host + url.pathname;
        query = "object" === typeof url.query ? stringify(url.query) : url.query;
        if (query) result += "?" !== query.charAt(0) ? "?" + query : query;
        if (url.hash) result += url.hash;
        return result;
      }
      Url.prototype = { set, toString };
      Url.extractProtocol = extractProtocol;
      Url.location = lolcation;
      Url.trimLeft = trimLeft;
      Url.qs = qs;
      module.exports = Url;
    }
  });

  // node_modules/tus-js-client/lib.esm/uuid.js
  function uuid() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(c) {
      var r = Math.random() * 16 | 0;
      var v = c === "x" ? r : r & 3 | 8;
      return v.toString(16);
    });
  }
  var init_uuid = __esm({
    "node_modules/tus-js-client/lib.esm/uuid.js"() {
    }
  });

  // node_modules/tus-js-client/lib.esm/upload.js
  function _regeneratorRuntime() {
    "use strict";
    _regeneratorRuntime = function _regeneratorRuntime3() {
      return e;
    };
    var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function(t2, e2, r2) {
      t2[e2] = r2.value;
    }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag";
    function define(t2, e2, r2) {
      return Object.defineProperty(t2, e2, { value: r2, enumerable: true, configurable: true, writable: true }), t2[e2];
    }
    try {
      define({}, "");
    } catch (t2) {
      define = function define2(t3, e2, r2) {
        return t3[e2] = r2;
      };
    }
    function wrap(t2, e2, r2, n2) {
      var i2 = e2 && e2.prototype instanceof Generator ? e2 : Generator, a2 = Object.create(i2.prototype), c2 = new Context(n2 || []);
      return o(a2, "_invoke", { value: makeInvokeMethod(t2, r2, c2) }), a2;
    }
    function tryCatch(t2, e2, r2) {
      try {
        return { type: "normal", arg: t2.call(e2, r2) };
      } catch (t3) {
        return { type: "throw", arg: t3 };
      }
    }
    e.wrap = wrap;
    var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {};
    function Generator() {
    }
    function GeneratorFunction() {
    }
    function GeneratorFunctionPrototype() {
    }
    var p = {};
    define(p, a, function() {
      return this;
    });
    var d = Object.getPrototypeOf, v = d && d(d(values([])));
    v && v !== r && n.call(v, a) && (p = v);
    var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p);
    function defineIteratorMethods(t2) {
      ["next", "throw", "return"].forEach(function(e2) {
        define(t2, e2, function(t3) {
          return this._invoke(e2, t3);
        });
      });
    }
    function AsyncIterator(t2, e2) {
      function invoke(r3, o2, i2, a2) {
        var c2 = tryCatch(t2[r3], t2, o2);
        if ("throw" !== c2.type) {
          var u2 = c2.arg, h2 = u2.value;
          return h2 && "object" == _typeof3(h2) && n.call(h2, "__await") ? e2.resolve(h2.__await).then(function(t3) {
            invoke("next", t3, i2, a2);
          }, function(t3) {
            invoke("throw", t3, i2, a2);
          }) : e2.resolve(h2).then(function(t3) {
            u2.value = t3, i2(u2);
          }, function(t3) {
            return invoke("throw", t3, i2, a2);
          });
        }
        a2(c2.arg);
      }
      var r2;
      o(this, "_invoke", { value: function value(t3, n2) {
        function callInvokeWithMethodAndArg() {
          return new e2(function(e3, r3) {
            invoke(t3, n2, e3, r3);
          });
        }
        return r2 = r2 ? r2.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg();
      } });
    }
    function makeInvokeMethod(e2, r2, n2) {
      var o2 = h;
      return function(i2, a2) {
        if (o2 === f) throw Error("Generator is already running");
        if (o2 === s) {
          if ("throw" === i2) throw a2;
          return { value: t, done: true };
        }
        for (n2.method = i2, n2.arg = a2; ; ) {
          var c2 = n2.delegate;
          if (c2) {
            var u2 = maybeInvokeDelegate(c2, n2);
            if (u2) {
              if (u2 === y) continue;
              return u2;
            }
          }
          if ("next" === n2.method) n2.sent = n2._sent = n2.arg;
          else if ("throw" === n2.method) {
            if (o2 === h) throw o2 = s, n2.arg;
            n2.dispatchException(n2.arg);
          } else "return" === n2.method && n2.abrupt("return", n2.arg);
          o2 = f;
          var p2 = tryCatch(e2, r2, n2);
          if ("normal" === p2.type) {
            if (o2 = n2.done ? s : l, p2.arg === y) continue;
            return { value: p2.arg, done: n2.done };
          }
          "throw" === p2.type && (o2 = s, n2.method = "throw", n2.arg = p2.arg);
        }
      };
    }
    function maybeInvokeDelegate(e2, r2) {
      var n2 = r2.method, o2 = e2.iterator[n2];
      if (o2 === t) return r2.delegate = null, "throw" === n2 && e2.iterator["return"] && (r2.method = "return", r2.arg = t, maybeInvokeDelegate(e2, r2), "throw" === r2.method) || "return" !== n2 && (r2.method = "throw", r2.arg = new TypeError("The iterator does not provide a '" + n2 + "' method")), y;
      var i2 = tryCatch(o2, e2.iterator, r2.arg);
      if ("throw" === i2.type) return r2.method = "throw", r2.arg = i2.arg, r2.delegate = null, y;
      var a2 = i2.arg;
      return a2 ? a2.done ? (r2[e2.resultName] = a2.value, r2.next = e2.nextLoc, "return" !== r2.method && (r2.method = "next", r2.arg = t), r2.delegate = null, y) : a2 : (r2.method = "throw", r2.arg = new TypeError("iterator result is not an object"), r2.delegate = null, y);
    }
    function pushTryEntry(t2) {
      var e2 = { tryLoc: t2[0] };
      1 in t2 && (e2.catchLoc = t2[1]), 2 in t2 && (e2.finallyLoc = t2[2], e2.afterLoc = t2[3]), this.tryEntries.push(e2);
    }
    function resetTryEntry(t2) {
      var e2 = t2.completion || {};
      e2.type = "normal", delete e2.arg, t2.completion = e2;
    }
    function Context(t2) {
      this.tryEntries = [{ tryLoc: "root" }], t2.forEach(pushTryEntry, this), this.reset(true);
    }
    function values(e2) {
      if (e2 || "" === e2) {
        var r2 = e2[a];
        if (r2) return r2.call(e2);
        if ("function" == typeof e2.next) return e2;
        if (!isNaN(e2.length)) {
          var o2 = -1, i2 = function next() {
            for (; ++o2 < e2.length; ) if (n.call(e2, o2)) return next.value = e2[o2], next.done = false, next;
            return next.value = t, next.done = true, next;
          };
          return i2.next = i2;
        }
      }
      throw new TypeError(_typeof3(e2) + " is not iterable");
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: true }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: true }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function(t2) {
      var e2 = "function" == typeof t2 && t2.constructor;
      return !!e2 && (e2 === GeneratorFunction || "GeneratorFunction" === (e2.displayName || e2.name));
    }, e.mark = function(t2) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(t2, GeneratorFunctionPrototype) : (t2.__proto__ = GeneratorFunctionPrototype, define(t2, u, "GeneratorFunction")), t2.prototype = Object.create(g), t2;
    }, e.awrap = function(t2) {
      return { __await: t2 };
    }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function() {
      return this;
    }), e.AsyncIterator = AsyncIterator, e.async = function(t2, r2, n2, o2, i2) {
      void 0 === i2 && (i2 = Promise);
      var a2 = new AsyncIterator(wrap(t2, r2, n2, o2), i2);
      return e.isGeneratorFunction(r2) ? a2 : a2.next().then(function(t3) {
        return t3.done ? t3.value : a2.next();
      });
    }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function() {
      return this;
    }), define(g, "toString", function() {
      return "[object Generator]";
    }), e.keys = function(t2) {
      var e2 = Object(t2), r2 = [];
      for (var n2 in e2) r2.push(n2);
      return r2.reverse(), function next() {
        for (; r2.length; ) {
          var t3 = r2.pop();
          if (t3 in e2) return next.value = t3, next.done = false, next;
        }
        return next.done = true, next;
      };
    }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e2) {
      if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = false, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e2) for (var r2 in this) "t" === r2.charAt(0) && n.call(this, r2) && !isNaN(+r2.slice(1)) && (this[r2] = t);
    }, stop: function stop() {
      this.done = true;
      var t2 = this.tryEntries[0].completion;
      if ("throw" === t2.type) throw t2.arg;
      return this.rval;
    }, dispatchException: function dispatchException(e2) {
      if (this.done) throw e2;
      var r2 = this;
      function handle(n2, o3) {
        return a2.type = "throw", a2.arg = e2, r2.next = n2, o3 && (r2.method = "next", r2.arg = t), !!o3;
      }
      for (var o2 = this.tryEntries.length - 1; o2 >= 0; --o2) {
        var i2 = this.tryEntries[o2], a2 = i2.completion;
        if ("root" === i2.tryLoc) return handle("end");
        if (i2.tryLoc <= this.prev) {
          var c2 = n.call(i2, "catchLoc"), u2 = n.call(i2, "finallyLoc");
          if (c2 && u2) {
            if (this.prev < i2.catchLoc) return handle(i2.catchLoc, true);
            if (this.prev < i2.finallyLoc) return handle(i2.finallyLoc);
          } else if (c2) {
            if (this.prev < i2.catchLoc) return handle(i2.catchLoc, true);
          } else {
            if (!u2) throw Error("try statement without catch or finally");
            if (this.prev < i2.finallyLoc) return handle(i2.finallyLoc);
          }
        }
      }
    }, abrupt: function abrupt(t2, e2) {
      for (var r2 = this.tryEntries.length - 1; r2 >= 0; --r2) {
        var o2 = this.tryEntries[r2];
        if (o2.tryLoc <= this.prev && n.call(o2, "finallyLoc") && this.prev < o2.finallyLoc) {
          var i2 = o2;
          break;
        }
      }
      i2 && ("break" === t2 || "continue" === t2) && i2.tryLoc <= e2 && e2 <= i2.finallyLoc && (i2 = null);
      var a2 = i2 ? i2.completion : {};
      return a2.type = t2, a2.arg = e2, i2 ? (this.method = "next", this.next = i2.finallyLoc, y) : this.complete(a2);
    }, complete: function complete(t2, e2) {
      if ("throw" === t2.type) throw t2.arg;
      return "break" === t2.type || "continue" === t2.type ? this.next = t2.arg : "return" === t2.type ? (this.rval = this.arg = t2.arg, this.method = "return", this.next = "end") : "normal" === t2.type && e2 && (this.next = e2), y;
    }, finish: function finish(t2) {
      for (var e2 = this.tryEntries.length - 1; e2 >= 0; --e2) {
        var r2 = this.tryEntries[e2];
        if (r2.finallyLoc === t2) return this.complete(r2.completion, r2.afterLoc), resetTryEntry(r2), y;
      }
    }, "catch": function _catch(t2) {
      for (var e2 = this.tryEntries.length - 1; e2 >= 0; --e2) {
        var r2 = this.tryEntries[e2];
        if (r2.tryLoc === t2) {
          var n2 = r2.completion;
          if ("throw" === n2.type) {
            var o2 = n2.arg;
            resetTryEntry(r2);
          }
          return o2;
        }
      }
      throw Error("illegal catch attempt");
    }, delegateYield: function delegateYield(e2, r2, n2) {
      return this.delegate = { iterator: values(e2), resultName: r2, nextLoc: n2 }, "next" === this.method && (this.arg = t), y;
    } }, e;
  }
  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
    try {
      var info = gen[key](arg);
      var value = info.value;
    } catch (error) {
      reject(error);
      return;
    }
    if (info.done) {
      resolve(value);
    } else {
      Promise.resolve(value).then(_next, _throw);
    }
  }
  function _asyncToGenerator(fn) {
    return function() {
      var self2 = this, args = arguments;
      return new Promise(function(resolve, reject) {
        var gen = fn.apply(self2, args);
        function _next(value) {
          asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
        }
        function _throw(err) {
          asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
        }
        _next(void 0);
      });
    };
  }
  function _slicedToArray(arr, i) {
    return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _iterableToArrayLimit(r, l) {
    var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
    if (null != t) {
      var e, n, i, u, a = [], f = true, o = false;
      try {
        if (i = (t = t.call(r)).next, 0 === l) {
          if (Object(t) !== t) return;
          f = false;
        } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = true) ;
      } catch (r2) {
        o = true, n = r2;
      } finally {
        try {
          if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
        } finally {
          if (o) throw n;
        }
      }
      return a;
    }
  }
  function _arrayWithHoles(arr) {
    if (Array.isArray(arr)) return arr;
  }
  function _typeof3(o) {
    "@babel/helpers - typeof";
    return _typeof3 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
      return typeof o2;
    } : function(o2) {
      return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
    }, _typeof3(o);
  }
  function _createForOfIteratorHelper(o, allowArrayLike) {
    var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"];
    if (!it) {
      if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") {
        if (it) o = it;
        var i = 0;
        var F = function F2() {
        };
        return { s: F, n: function n() {
          if (i >= o.length) return { done: true };
          return { done: false, value: o[i++] };
        }, e: function e(_e) {
          throw _e;
        }, f: F };
      }
      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    var normalCompletion = true, didErr = false, err;
    return { s: function s() {
      it = it.call(o);
    }, n: function n() {
      var step = it.next();
      normalCompletion = step.done;
      return step;
    }, e: function e(_e2) {
      didErr = true;
      err = _e2;
    }, f: function f() {
      try {
        if (!normalCompletion && it["return"] != null) it["return"]();
      } finally {
        if (didErr) throw err;
      }
    } };
  }
  function _unsupportedIterableToArray(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _arrayLikeToArray(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(o);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
  }
  function _arrayLikeToArray(arr, len2) {
    if (len2 == null || len2 > arr.length) len2 = arr.length;
    for (var i = 0, arr2 = new Array(len2); i < len2; i++) arr2[i] = arr[i];
    return arr2;
  }
  function ownKeys(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      r && (o = o.filter(function(r2) {
        return Object.getOwnPropertyDescriptor(e, r2).enumerable;
      })), t.push.apply(t, o);
    }
    return t;
  }
  function _objectSpread(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = null != arguments[r] ? arguments[r] : {};
      r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
        _defineProperty(e, r2, t[r2]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
        Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
      });
    }
    return e;
  }
  function _defineProperty(obj, key, value) {
    key = _toPropertyKey3(key);
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  function _classCallCheck3(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function _defineProperties3(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, _toPropertyKey3(descriptor.key), descriptor);
    }
  }
  function _createClass3(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties3(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties3(Constructor, staticProps);
    Object.defineProperty(Constructor, "prototype", { writable: false });
    return Constructor;
  }
  function _toPropertyKey3(t) {
    var i = _toPrimitive3(t, "string");
    return "symbol" == _typeof3(i) ? i : i + "";
  }
  function _toPrimitive3(t, r) {
    if ("object" != _typeof3(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != _typeof3(i)) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function encodeMetadata(metadata) {
    return Object.entries(metadata).map(function(_ref3) {
      var _ref4 = _slicedToArray(_ref3, 2), key = _ref4[0], value = _ref4[1];
      return "".concat(key, " ").concat(gBase64.encode(String(value)));
    }).join(",");
  }
  function inStatusCategory(status, category) {
    return status >= category && status < category + 100;
  }
  function openRequest(method, url, options) {
    var req = options.httpStack.createRequest(method, url);
    if (options.protocol === PROTOCOL_IETF_DRAFT_03) {
      req.setHeader("Upload-Draft-Interop-Version", "5");
    } else if (options.protocol === PROTOCOL_IETF_DRAFT_05) {
      req.setHeader("Upload-Draft-Interop-Version", "6");
    } else {
      req.setHeader("Tus-Resumable", "1.0.0");
    }
    var headers = options.headers || {};
    for (var _i2 = 0, _Object$entries = Object.entries(headers); _i2 < _Object$entries.length; _i2++) {
      var _Object$entries$_i = _slicedToArray(_Object$entries[_i2], 2), name = _Object$entries$_i[0], value = _Object$entries$_i[1];
      req.setHeader(name, value);
    }
    if (options.addRequestId) {
      var requestId = uuid();
      req.setHeader("X-Request-ID", requestId);
    }
    return req;
  }
  function sendRequest(_x, _x2, _x3) {
    return _sendRequest2.apply(this, arguments);
  }
  function _sendRequest2() {
    _sendRequest2 = _asyncToGenerator(/* @__PURE__ */ _regeneratorRuntime().mark(function _callee(req, body, options) {
      var res;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            if (!(typeof options.onBeforeRequest === "function")) {
              _context.next = 3;
              break;
            }
            _context.next = 3;
            return options.onBeforeRequest(req);
          case 3:
            _context.next = 5;
            return req.send(body);
          case 5:
            res = _context.sent;
            if (!(typeof options.onAfterResponse === "function")) {
              _context.next = 9;
              break;
            }
            _context.next = 9;
            return options.onAfterResponse(req, res);
          case 9:
            return _context.abrupt("return", res);
          case 10:
          case "end":
            return _context.stop();
        }
      }, _callee);
    }));
    return _sendRequest2.apply(this, arguments);
  }
  function isOnline() {
    var online = true;
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      online = false;
    }
    return online;
  }
  function shouldRetry(err, retryAttempt, options) {
    if (options.retryDelays == null || retryAttempt >= options.retryDelays.length || err.originalRequest == null) {
      return false;
    }
    if (options && typeof options.onShouldRetry === "function") {
      return options.onShouldRetry(err, retryAttempt, options);
    }
    return defaultOnShouldRetry(err);
  }
  function defaultOnShouldRetry(err) {
    var status = err.originalResponse ? err.originalResponse.getStatus() : 0;
    return (!inStatusCategory(status, 400) || status === 409 || status === 423) && isOnline();
  }
  function resolveUrl(origin, link) {
    return new import_url_parse.default(link, origin).toString();
  }
  function splitSizeIntoParts(totalSize, partCount) {
    var partSize = Math.floor(totalSize / partCount);
    var parts = [];
    for (var i = 0; i < partCount; i++) {
      parts.push({
        start: partSize * i,
        end: partSize * (i + 1)
      });
    }
    parts[partCount - 1].end = totalSize;
    return parts;
  }
  var import_url_parse, PROTOCOL_TUS_V1, PROTOCOL_IETF_DRAFT_03, PROTOCOL_IETF_DRAFT_05, defaultOptions2, BaseUpload, upload_default;
  var init_upload = __esm({
    "node_modules/tus-js-client/lib.esm/upload.js"() {
      init_base64();
      import_url_parse = __toESM(require_url_parse());
      init_error();
      init_logger();
      init_uuid();
      PROTOCOL_TUS_V1 = "tus-v1";
      PROTOCOL_IETF_DRAFT_03 = "ietf-draft-03";
      PROTOCOL_IETF_DRAFT_05 = "ietf-draft-05";
      defaultOptions2 = {
        endpoint: null,
        uploadUrl: null,
        metadata: {},
        metadataForPartialUploads: {},
        fingerprint: null,
        uploadSize: null,
        onProgress: null,
        onChunkComplete: null,
        onSuccess: null,
        onError: null,
        onUploadUrlAvailable: null,
        overridePatchMethod: false,
        headers: {},
        addRequestId: false,
        onBeforeRequest: null,
        onAfterResponse: null,
        onShouldRetry: defaultOnShouldRetry,
        chunkSize: Number.POSITIVE_INFINITY,
        retryDelays: [0, 1e3, 3e3, 5e3],
        parallelUploads: 1,
        parallelUploadBoundaries: null,
        storeFingerprintForResuming: true,
        removeFingerprintOnSuccess: false,
        uploadLengthDeferred: false,
        uploadDataDuringCreation: false,
        urlStorage: null,
        fileReader: null,
        httpStack: null,
        protocol: PROTOCOL_TUS_V1
      };
      BaseUpload = /* @__PURE__ */ (function() {
        function BaseUpload2(file, options) {
          _classCallCheck3(this, BaseUpload2);
          if ("resume" in options) {
            console.log("tus: The `resume` option has been removed in tus-js-client v2. Please use the URL storage API instead.");
          }
          this.options = options;
          this.options.chunkSize = Number(this.options.chunkSize);
          this._urlStorage = this.options.urlStorage;
          this.file = file;
          this.url = null;
          this._req = null;
          this._fingerprint = null;
          this._urlStorageKey = null;
          this._offset = null;
          this._aborted = false;
          this._size = null;
          this._source = null;
          this._retryAttempt = 0;
          this._retryTimeout = null;
          this._offsetBeforeRetry = 0;
          this._parallelUploads = null;
          this._parallelUploadUrls = null;
        }
        return _createClass3(BaseUpload2, [{
          key: "findPreviousUploads",
          value: function findPreviousUploads() {
            var _this = this;
            return this.options.fingerprint(this.file, this.options).then(function(fingerprint2) {
              return _this._urlStorage.findUploadsByFingerprint(fingerprint2);
            });
          }
        }, {
          key: "resumeFromPreviousUpload",
          value: function resumeFromPreviousUpload(previousUpload) {
            this.url = previousUpload.uploadUrl || null;
            this._parallelUploadUrls = previousUpload.parallelUploadUrls || null;
            this._urlStorageKey = previousUpload.urlStorageKey;
          }
        }, {
          key: "start",
          value: function start() {
            var _this2 = this;
            var file = this.file;
            if (!file) {
              this._emitError(new Error("tus: no file or stream to upload provided"));
              return;
            }
            if (![PROTOCOL_TUS_V1, PROTOCOL_IETF_DRAFT_03, PROTOCOL_IETF_DRAFT_05].includes(this.options.protocol)) {
              this._emitError(new Error("tus: unsupported protocol ".concat(this.options.protocol)));
              return;
            }
            if (!this.options.endpoint && !this.options.uploadUrl && !this.url) {
              this._emitError(new Error("tus: neither an endpoint or an upload URL is provided"));
              return;
            }
            var retryDelays = this.options.retryDelays;
            if (retryDelays != null && Object.prototype.toString.call(retryDelays) !== "[object Array]") {
              this._emitError(new Error("tus: the `retryDelays` option must either be an array or null"));
              return;
            }
            if (this.options.parallelUploads > 1) {
              for (var _i = 0, _arr = ["uploadUrl", "uploadSize", "uploadLengthDeferred"]; _i < _arr.length; _i++) {
                var optionName = _arr[_i];
                if (this.options[optionName]) {
                  this._emitError(new Error("tus: cannot use the ".concat(optionName, " option when parallelUploads is enabled")));
                  return;
                }
              }
            }
            if (this.options.parallelUploadBoundaries) {
              if (this.options.parallelUploads <= 1) {
                this._emitError(new Error("tus: cannot use the `parallelUploadBoundaries` option when `parallelUploads` is disabled"));
                return;
              }
              if (this.options.parallelUploads !== this.options.parallelUploadBoundaries.length) {
                this._emitError(new Error("tus: the `parallelUploadBoundaries` must have the same length as the value of `parallelUploads`"));
                return;
              }
            }
            this.options.fingerprint(file, this.options).then(function(fingerprint2) {
              if (fingerprint2 == null) {
                log("No fingerprint was calculated meaning that the upload cannot be stored in the URL storage.");
              } else {
                log("Calculated fingerprint: ".concat(fingerprint2));
              }
              _this2._fingerprint = fingerprint2;
              if (_this2._source) {
                return _this2._source;
              }
              return _this2.options.fileReader.openFile(file, _this2.options.chunkSize);
            }).then(function(source) {
              _this2._source = source;
              if (_this2.options.uploadLengthDeferred) {
                _this2._size = null;
              } else if (_this2.options.uploadSize != null) {
                _this2._size = Number(_this2.options.uploadSize);
                if (Number.isNaN(_this2._size)) {
                  _this2._emitError(new Error("tus: cannot convert `uploadSize` option into a number"));
                  return;
                }
              } else {
                _this2._size = _this2._source.size;
                if (_this2._size == null) {
                  _this2._emitError(new Error("tus: cannot automatically derive upload's size from input. Specify it manually using the `uploadSize` option or use the `uploadLengthDeferred` option"));
                  return;
                }
              }
              if (_this2.options.parallelUploads > 1 || _this2._parallelUploadUrls != null) {
                _this2._startParallelUpload();
              } else {
                _this2._startSingleUpload();
              }
            })["catch"](function(err) {
              _this2._emitError(err);
            });
          }
          /**
           * Initiate the uploading procedure for a parallelized upload, where one file is split into
           * multiple request which are run in parallel.
           *
           * @api private
           */
        }, {
          key: "_startParallelUpload",
          value: function _startParallelUpload() {
            var _this$options$paralle, _this3 = this;
            var totalSize = this._size;
            var totalProgress = 0;
            this._parallelUploads = [];
            var partCount = this._parallelUploadUrls != null ? this._parallelUploadUrls.length : this.options.parallelUploads;
            var parts = (_this$options$paralle = this.options.parallelUploadBoundaries) !== null && _this$options$paralle !== void 0 ? _this$options$paralle : splitSizeIntoParts(this._source.size, partCount);
            if (this._parallelUploadUrls) {
              parts.forEach(function(part, index) {
                part.uploadUrl = _this3._parallelUploadUrls[index] || null;
              });
            }
            this._parallelUploadUrls = new Array(parts.length);
            var uploads = parts.map(function(part, index) {
              var lastPartProgress = 0;
              return _this3._source.slice(part.start, part.end).then(function(_ref) {
                var value = _ref.value;
                return new Promise(function(resolve, reject) {
                  var options = _objectSpread(_objectSpread({}, _this3.options), {}, {
                    // If available, the partial upload should be resumed from a previous URL.
                    uploadUrl: part.uploadUrl || null,
                    // We take manually care of resuming for partial uploads, so they should
                    // not be stored in the URL storage.
                    storeFingerprintForResuming: false,
                    removeFingerprintOnSuccess: false,
                    // Reset the parallelUploads option to not cause recursion.
                    parallelUploads: 1,
                    // Reset this option as we are not doing a parallel upload.
                    parallelUploadBoundaries: null,
                    metadata: _this3.options.metadataForPartialUploads,
                    // Add the header to indicate the this is a partial upload.
                    headers: _objectSpread(_objectSpread({}, _this3.options.headers), {}, {
                      "Upload-Concat": "partial"
                    }),
                    // Reject or resolve the promise if the upload errors or completes.
                    onSuccess: resolve,
                    onError: reject,
                    // Based in the progress for this partial upload, calculate the progress
                    // for the entire final upload.
                    onProgress: function onProgress(newPartProgress) {
                      totalProgress = totalProgress - lastPartProgress + newPartProgress;
                      lastPartProgress = newPartProgress;
                      _this3._emitProgress(totalProgress, totalSize);
                    },
                    // Wait until every partial upload has an upload URL, so we can add
                    // them to the URL storage.
                    onUploadUrlAvailable: function onUploadUrlAvailable() {
                      _this3._parallelUploadUrls[index] = upload.url;
                      if (_this3._parallelUploadUrls.filter(function(u) {
                        return Boolean(u);
                      }).length === parts.length) {
                        _this3._saveUploadInUrlStorage();
                      }
                    }
                  });
                  var upload = new BaseUpload2(value, options);
                  upload.start();
                  _this3._parallelUploads.push(upload);
                });
              });
            });
            var req;
            Promise.all(uploads).then(function() {
              req = _this3._openRequest("POST", _this3.options.endpoint);
              req.setHeader("Upload-Concat", "final;".concat(_this3._parallelUploadUrls.join(" ")));
              var metadata = encodeMetadata(_this3.options.metadata);
              if (metadata !== "") {
                req.setHeader("Upload-Metadata", metadata);
              }
              return _this3._sendRequest(req, null);
            }).then(function(res) {
              if (!inStatusCategory(res.getStatus(), 200)) {
                _this3._emitHttpError(req, res, "tus: unexpected response while creating upload");
                return;
              }
              var location = res.getHeader("Location");
              if (location == null) {
                _this3._emitHttpError(req, res, "tus: invalid or missing Location header");
                return;
              }
              _this3.url = resolveUrl(_this3.options.endpoint, location);
              log("Created upload at ".concat(_this3.url));
              _this3._emitSuccess(res);
            })["catch"](function(err) {
              _this3._emitError(err);
            });
          }
          /**
           * Initiate the uploading procedure for a non-parallel upload. Here the entire file is
           * uploaded in a sequential matter.
           *
           * @api private
           */
        }, {
          key: "_startSingleUpload",
          value: function _startSingleUpload() {
            this._aborted = false;
            if (this.url != null) {
              log("Resuming upload from previous URL: ".concat(this.url));
              this._resumeUpload();
              return;
            }
            if (this.options.uploadUrl != null) {
              log("Resuming upload from provided URL: ".concat(this.options.uploadUrl));
              this.url = this.options.uploadUrl;
              this._resumeUpload();
              return;
            }
            log("Creating a new upload");
            this._createUpload();
          }
          /**
           * Abort any running request and stop the current upload. After abort is called, no event
           * handler will be invoked anymore. You can use the `start` method to resume the upload
           * again.
           * If `shouldTerminate` is true, the `terminate` function will be called to remove the
           * current upload from the server.
           *
           * @param {boolean} shouldTerminate True if the upload should be deleted from the server.
           * @return {Promise} The Promise will be resolved/rejected when the requests finish.
           */
        }, {
          key: "abort",
          value: function abort(shouldTerminate) {
            var _this4 = this;
            if (this._parallelUploads != null) {
              var _iterator = _createForOfIteratorHelper(this._parallelUploads), _step;
              try {
                for (_iterator.s(); !(_step = _iterator.n()).done; ) {
                  var upload = _step.value;
                  upload.abort(shouldTerminate);
                }
              } catch (err) {
                _iterator.e(err);
              } finally {
                _iterator.f();
              }
            }
            if (this._req !== null) {
              this._req.abort();
            }
            this._aborted = true;
            if (this._retryTimeout != null) {
              clearTimeout(this._retryTimeout);
              this._retryTimeout = null;
            }
            if (!shouldTerminate || this.url == null) {
              return Promise.resolve();
            }
            return BaseUpload2.terminate(this.url, this.options).then(function() {
              return _this4._removeFromUrlStorage();
            });
          }
        }, {
          key: "_emitHttpError",
          value: function _emitHttpError(req, res, message, causingErr) {
            this._emitError(new error_default(message, causingErr, req, res));
          }
        }, {
          key: "_emitError",
          value: function _emitError(err) {
            var _this5 = this;
            if (this._aborted) return;
            if (this.options.retryDelays != null) {
              var shouldResetDelays = this._offset != null && this._offset > this._offsetBeforeRetry;
              if (shouldResetDelays) {
                this._retryAttempt = 0;
              }
              if (shouldRetry(err, this._retryAttempt, this.options)) {
                var delay = this.options.retryDelays[this._retryAttempt++];
                this._offsetBeforeRetry = this._offset;
                this._retryTimeout = setTimeout(function() {
                  _this5.start();
                }, delay);
                return;
              }
            }
            if (typeof this.options.onError === "function") {
              this.options.onError(err);
            } else {
              throw err;
            }
          }
          /**
           * Publishes notification if the upload has been successfully completed.
           *
           * @param {object} lastResponse Last HTTP response.
           * @api private
           */
        }, {
          key: "_emitSuccess",
          value: function _emitSuccess(lastResponse) {
            if (this.options.removeFingerprintOnSuccess) {
              this._removeFromUrlStorage();
            }
            if (typeof this.options.onSuccess === "function") {
              this.options.onSuccess({
                lastResponse
              });
            }
          }
          /**
           * Publishes notification when data has been sent to the server. This
           * data may not have been accepted by the server yet.
           *
           * @param {number} bytesSent  Number of bytes sent to the server.
           * @param {number} bytesTotal Total number of bytes to be sent to the server.
           * @api private
           */
        }, {
          key: "_emitProgress",
          value: function _emitProgress(bytesSent, bytesTotal) {
            if (typeof this.options.onProgress === "function") {
              this.options.onProgress(bytesSent, bytesTotal);
            }
          }
          /**
           * Publishes notification when a chunk of data has been sent to the server
           * and accepted by the server.
           * @param {number} chunkSize  Size of the chunk that was accepted by the server.
           * @param {number} bytesAccepted Total number of bytes that have been
           *                                accepted by the server.
           * @param {number} bytesTotal Total number of bytes to be sent to the server.
           * @api private
           */
        }, {
          key: "_emitChunkComplete",
          value: function _emitChunkComplete(chunkSize, bytesAccepted, bytesTotal) {
            if (typeof this.options.onChunkComplete === "function") {
              this.options.onChunkComplete(chunkSize, bytesAccepted, bytesTotal);
            }
          }
          /**
           * Create a new upload using the creation extension by sending a POST
           * request to the endpoint. After successful creation the file will be
           * uploaded
           *
           * @api private
           */
        }, {
          key: "_createUpload",
          value: function _createUpload() {
            var _this6 = this;
            if (!this.options.endpoint) {
              this._emitError(new Error("tus: unable to create upload because no endpoint is provided"));
              return;
            }
            var req = this._openRequest("POST", this.options.endpoint);
            if (this.options.uploadLengthDeferred) {
              req.setHeader("Upload-Defer-Length", "1");
            } else {
              req.setHeader("Upload-Length", "".concat(this._size));
            }
            var metadata = encodeMetadata(this.options.metadata);
            if (metadata !== "") {
              req.setHeader("Upload-Metadata", metadata);
            }
            var promise;
            if (this.options.uploadDataDuringCreation && !this.options.uploadLengthDeferred) {
              this._offset = 0;
              promise = this._addChunkToRequest(req);
            } else {
              if (this.options.protocol === PROTOCOL_IETF_DRAFT_03 || this.options.protocol === PROTOCOL_IETF_DRAFT_05) {
                req.setHeader("Upload-Complete", "?0");
              }
              promise = this._sendRequest(req, null);
            }
            promise.then(function(res) {
              if (!inStatusCategory(res.getStatus(), 200)) {
                _this6._emitHttpError(req, res, "tus: unexpected response while creating upload");
                return;
              }
              var location = res.getHeader("Location");
              if (location == null) {
                _this6._emitHttpError(req, res, "tus: invalid or missing Location header");
                return;
              }
              _this6.url = resolveUrl(_this6.options.endpoint, location);
              log("Created upload at ".concat(_this6.url));
              if (typeof _this6.options.onUploadUrlAvailable === "function") {
                _this6.options.onUploadUrlAvailable();
              }
              if (_this6._size === 0) {
                _this6._emitSuccess(res);
                _this6._source.close();
                return;
              }
              _this6._saveUploadInUrlStorage().then(function() {
                if (_this6.options.uploadDataDuringCreation) {
                  _this6._handleUploadResponse(req, res);
                } else {
                  _this6._offset = 0;
                  _this6._performUpload();
                }
              });
            })["catch"](function(err) {
              _this6._emitHttpError(req, null, "tus: failed to create upload", err);
            });
          }
          /*
           * Try to resume an existing upload. First a HEAD request will be sent
           * to retrieve the offset. If the request fails a new upload will be
           * created. In the case of a successful response the file will be uploaded.
           *
           * @api private
           */
        }, {
          key: "_resumeUpload",
          value: function _resumeUpload() {
            var _this7 = this;
            var req = this._openRequest("HEAD", this.url);
            var promise = this._sendRequest(req, null);
            promise.then(function(res) {
              var status = res.getStatus();
              if (!inStatusCategory(status, 200)) {
                if (status === 423) {
                  _this7._emitHttpError(req, res, "tus: upload is currently locked; retry later");
                  return;
                }
                if (inStatusCategory(status, 400)) {
                  _this7._removeFromUrlStorage();
                }
                if (!_this7.options.endpoint) {
                  _this7._emitHttpError(req, res, "tus: unable to resume upload (new upload cannot be created without an endpoint)");
                  return;
                }
                _this7.url = null;
                _this7._createUpload();
                return;
              }
              var offset = Number.parseInt(res.getHeader("Upload-Offset"), 10);
              if (Number.isNaN(offset)) {
                _this7._emitHttpError(req, res, "tus: invalid or missing offset value");
                return;
              }
              var length = Number.parseInt(res.getHeader("Upload-Length"), 10);
              if (Number.isNaN(length) && !_this7.options.uploadLengthDeferred && _this7.options.protocol === PROTOCOL_TUS_V1) {
                _this7._emitHttpError(req, res, "tus: invalid or missing length value");
                return;
              }
              if (typeof _this7.options.onUploadUrlAvailable === "function") {
                _this7.options.onUploadUrlAvailable();
              }
              _this7._saveUploadInUrlStorage().then(function() {
                if (offset === length) {
                  _this7._emitProgress(length, length);
                  _this7._emitSuccess(res);
                  return;
                }
                _this7._offset = offset;
                _this7._performUpload();
              });
            })["catch"](function(err) {
              _this7._emitHttpError(req, null, "tus: failed to resume upload", err);
            });
          }
          /**
           * Start uploading the file using PATCH requests. The file will be divided
           * into chunks as specified in the chunkSize option. During the upload
           * the onProgress event handler may be invoked multiple times.
           *
           * @api private
           */
        }, {
          key: "_performUpload",
          value: function _performUpload() {
            var _this8 = this;
            if (this._aborted) {
              return;
            }
            var req;
            if (this.options.overridePatchMethod) {
              req = this._openRequest("POST", this.url);
              req.setHeader("X-HTTP-Method-Override", "PATCH");
            } else {
              req = this._openRequest("PATCH", this.url);
            }
            req.setHeader("Upload-Offset", "".concat(this._offset));
            var promise = this._addChunkToRequest(req);
            promise.then(function(res) {
              if (!inStatusCategory(res.getStatus(), 200)) {
                _this8._emitHttpError(req, res, "tus: unexpected response while uploading chunk");
                return;
              }
              _this8._handleUploadResponse(req, res);
            })["catch"](function(err) {
              if (_this8._aborted) {
                return;
              }
              _this8._emitHttpError(req, null, "tus: failed to upload chunk at offset ".concat(_this8._offset), err);
            });
          }
          /**
           * _addChunktoRequest reads a chunk from the source and sends it using the
           * supplied request object. It will not handle the response.
           *
           * @api private
           */
        }, {
          key: "_addChunkToRequest",
          value: function _addChunkToRequest(req) {
            var _this9 = this;
            var start = this._offset;
            var end = this._offset + this.options.chunkSize;
            req.setProgressHandler(function(bytesSent) {
              _this9._emitProgress(start + bytesSent, _this9._size);
            });
            if (this.options.protocol === PROTOCOL_TUS_V1) {
              req.setHeader("Content-Type", "application/offset+octet-stream");
            } else if (this.options.protocol === PROTOCOL_IETF_DRAFT_05) {
              req.setHeader("Content-Type", "application/partial-upload");
            }
            if ((end === Number.POSITIVE_INFINITY || end > this._size) && !this.options.uploadLengthDeferred) {
              end = this._size;
            }
            return this._source.slice(start, end).then(function(_ref2) {
              var value = _ref2.value, done = _ref2.done;
              var valueSize = value !== null && value !== void 0 && value.size ? value.size : 0;
              if (_this9.options.uploadLengthDeferred && done) {
                _this9._size = _this9._offset + valueSize;
                req.setHeader("Upload-Length", "".concat(_this9._size));
              }
              var newSize = _this9._offset + valueSize;
              if (!_this9.options.uploadLengthDeferred && done && newSize !== _this9._size) {
                return Promise.reject(new Error("upload was configured with a size of ".concat(_this9._size, " bytes, but the source is done after ").concat(newSize, " bytes")));
              }
              if (value === null) {
                return _this9._sendRequest(req);
              }
              if (_this9.options.protocol === PROTOCOL_IETF_DRAFT_03 || _this9.options.protocol === PROTOCOL_IETF_DRAFT_05) {
                req.setHeader("Upload-Complete", done ? "?1" : "?0");
              }
              _this9._emitProgress(_this9._offset, _this9._size);
              return _this9._sendRequest(req, value);
            });
          }
          /**
           * _handleUploadResponse is used by requests that haven been sent using _addChunkToRequest
           * and already have received a response.
           *
           * @api private
           */
        }, {
          key: "_handleUploadResponse",
          value: function _handleUploadResponse(req, res) {
            var offset = Number.parseInt(res.getHeader("Upload-Offset"), 10);
            if (Number.isNaN(offset)) {
              this._emitHttpError(req, res, "tus: invalid or missing offset value");
              return;
            }
            this._emitProgress(offset, this._size);
            this._emitChunkComplete(offset - this._offset, offset, this._size);
            this._offset = offset;
            if (offset === this._size) {
              this._emitSuccess(res);
              this._source.close();
              return;
            }
            this._performUpload();
          }
          /**
           * Create a new HTTP request object with the given method and URL.
           *
           * @api private
           */
        }, {
          key: "_openRequest",
          value: function _openRequest(method, url) {
            var req = openRequest(method, url, this.options);
            this._req = req;
            return req;
          }
          /**
           * Remove the entry in the URL storage, if it has been saved before.
           *
           * @api private
           */
        }, {
          key: "_removeFromUrlStorage",
          value: function _removeFromUrlStorage() {
            var _this10 = this;
            if (!this._urlStorageKey) return;
            this._urlStorage.removeUpload(this._urlStorageKey)["catch"](function(err) {
              _this10._emitError(err);
            });
            this._urlStorageKey = null;
          }
          /**
           * Add the upload URL to the URL storage, if possible.
           *
           * @api private
           */
        }, {
          key: "_saveUploadInUrlStorage",
          value: function _saveUploadInUrlStorage() {
            var _this11 = this;
            if (!this.options.storeFingerprintForResuming || !this._fingerprint || this._urlStorageKey !== null) {
              return Promise.resolve();
            }
            var storedUpload = {
              size: this._size,
              metadata: this.options.metadata,
              creationTime: (/* @__PURE__ */ new Date()).toString()
            };
            if (this._parallelUploads) {
              storedUpload.parallelUploadUrls = this._parallelUploadUrls;
            } else {
              storedUpload.uploadUrl = this.url;
            }
            return this._urlStorage.addUpload(this._fingerprint, storedUpload).then(function(urlStorageKey) {
              _this11._urlStorageKey = urlStorageKey;
            });
          }
          /**
           * Send a request with the provided body.
           *
           * @api private
           */
        }, {
          key: "_sendRequest",
          value: function _sendRequest(req) {
            var body = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
            return sendRequest(req, body, this.options);
          }
        }], [{
          key: "terminate",
          value: function terminate(url) {
            var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            var req = openRequest("DELETE", url, options);
            return sendRequest(req, null, options).then(function(res) {
              if (res.getStatus() === 204) {
                return;
              }
              throw new error_default("tus: unexpected response while terminating upload", null, req, res);
            })["catch"](function(err) {
              if (!(err instanceof error_default)) {
                err = new error_default("tus: failed to terminate upload", err, req, null);
              }
              if (!shouldRetry(err, 0, options)) {
                throw err;
              }
              var delay = options.retryDelays[0];
              var remainingDelays = options.retryDelays.slice(1);
              var newOptions = _objectSpread(_objectSpread({}, options), {}, {
                retryDelays: remainingDelays
              });
              return new Promise(function(resolve) {
                return setTimeout(resolve, delay);
              }).then(function() {
                return BaseUpload2.terminate(url, newOptions);
              });
            });
          }
        }]);
      })();
      BaseUpload.defaultOptions = defaultOptions2;
      upload_default = BaseUpload;
    }
  });

  // node_modules/tus-js-client/lib.esm/browser/isReactNative.js
  var isReactNative, isReactNative_default;
  var init_isReactNative = __esm({
    "node_modules/tus-js-client/lib.esm/browser/isReactNative.js"() {
      isReactNative = function isReactNative2() {
        return typeof navigator !== "undefined" && typeof navigator.product === "string" && navigator.product.toLowerCase() === "reactnative";
      };
      isReactNative_default = isReactNative;
    }
  });

  // node_modules/tus-js-client/lib.esm/browser/uriToBlob.js
  function uriToBlob(uri) {
    return new Promise(function(resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.responseType = "blob";
      xhr.onload = function() {
        var blob = xhr.response;
        resolve(blob);
      };
      xhr.onerror = function(err) {
        reject(err);
      };
      xhr.open("GET", uri);
      xhr.send();
    });
  }
  var init_uriToBlob = __esm({
    "node_modules/tus-js-client/lib.esm/browser/uriToBlob.js"() {
    }
  });

  // node_modules/tus-js-client/lib.esm/browser/sources/isCordova.js
  var isCordova, isCordova_default;
  var init_isCordova = __esm({
    "node_modules/tus-js-client/lib.esm/browser/sources/isCordova.js"() {
      isCordova = function isCordova2() {
        return typeof window !== "undefined" && (typeof window.PhoneGap !== "undefined" || typeof window.Cordova !== "undefined" || typeof window.cordova !== "undefined");
      };
      isCordova_default = isCordova;
    }
  });

  // node_modules/tus-js-client/lib.esm/browser/sources/readAsByteArray.js
  function readAsByteArray(chunk) {
    return new Promise(function(resolve, reject) {
      var reader = new FileReader();
      reader.onload = function() {
        var value = new Uint8Array(reader.result);
        resolve({
          value
        });
      };
      reader.onerror = function(err) {
        reject(err);
      };
      reader.readAsArrayBuffer(chunk);
    });
  }
  var init_readAsByteArray = __esm({
    "node_modules/tus-js-client/lib.esm/browser/sources/readAsByteArray.js"() {
    }
  });

  // node_modules/tus-js-client/lib.esm/browser/sources/FileSource.js
  function _typeof4(o) {
    "@babel/helpers - typeof";
    return _typeof4 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
      return typeof o2;
    } : function(o2) {
      return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
    }, _typeof4(o);
  }
  function _classCallCheck4(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function _defineProperties4(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, _toPropertyKey4(descriptor.key), descriptor);
    }
  }
  function _createClass4(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties4(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties4(Constructor, staticProps);
    Object.defineProperty(Constructor, "prototype", { writable: false });
    return Constructor;
  }
  function _toPropertyKey4(t) {
    var i = _toPrimitive4(t, "string");
    return "symbol" == _typeof4(i) ? i : i + "";
  }
  function _toPrimitive4(t, r) {
    if ("object" != _typeof4(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != _typeof4(i)) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  var FileSource;
  var init_FileSource = __esm({
    "node_modules/tus-js-client/lib.esm/browser/sources/FileSource.js"() {
      init_isCordova();
      init_readAsByteArray();
      FileSource = /* @__PURE__ */ (function() {
        function FileSource2(file) {
          _classCallCheck4(this, FileSource2);
          this._file = file;
          this.size = file.size;
        }
        return _createClass4(FileSource2, [{
          key: "slice",
          value: function slice(start, end) {
            if (isCordova_default()) {
              return readAsByteArray(this._file.slice(start, end));
            }
            var value = this._file.slice(start, end);
            var done = end >= this.size;
            return Promise.resolve({
              value,
              done
            });
          }
        }, {
          key: "close",
          value: function close() {
          }
        }]);
      })();
    }
  });

  // node_modules/tus-js-client/lib.esm/browser/sources/StreamSource.js
  function _typeof5(o) {
    "@babel/helpers - typeof";
    return _typeof5 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
      return typeof o2;
    } : function(o2) {
      return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
    }, _typeof5(o);
  }
  function _classCallCheck5(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function _defineProperties5(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, _toPropertyKey5(descriptor.key), descriptor);
    }
  }
  function _createClass5(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties5(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties5(Constructor, staticProps);
    Object.defineProperty(Constructor, "prototype", { writable: false });
    return Constructor;
  }
  function _toPropertyKey5(t) {
    var i = _toPrimitive5(t, "string");
    return "symbol" == _typeof5(i) ? i : i + "";
  }
  function _toPrimitive5(t, r) {
    if ("object" != _typeof5(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != _typeof5(i)) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  function len(blobOrArray) {
    if (blobOrArray === void 0) return 0;
    if (blobOrArray.size !== void 0) return blobOrArray.size;
    return blobOrArray.length;
  }
  function concat(a, b) {
    if (a.concat) {
      return a.concat(b);
    }
    if (a instanceof Blob) {
      return new Blob([a, b], {
        type: a.type
      });
    }
    if (a.set) {
      var c = new a.constructor(a.length + b.length);
      c.set(a);
      c.set(b, a.length);
      return c;
    }
    throw new Error("Unknown data type");
  }
  var StreamSource;
  var init_StreamSource = __esm({
    "node_modules/tus-js-client/lib.esm/browser/sources/StreamSource.js"() {
      StreamSource = /* @__PURE__ */ (function() {
        function StreamSource2(reader) {
          _classCallCheck5(this, StreamSource2);
          this._buffer = void 0;
          this._bufferOffset = 0;
          this._reader = reader;
          this._done = false;
        }
        return _createClass5(StreamSource2, [{
          key: "slice",
          value: function slice(start, end) {
            if (start < this._bufferOffset) {
              return Promise.reject(new Error("Requested data is before the reader's current offset"));
            }
            return this._readUntilEnoughDataOrDone(start, end);
          }
        }, {
          key: "_readUntilEnoughDataOrDone",
          value: function _readUntilEnoughDataOrDone(start, end) {
            var _this = this;
            var hasEnoughData = end <= this._bufferOffset + len(this._buffer);
            if (this._done || hasEnoughData) {
              var value = this._getDataFromBuffer(start, end);
              var done = value == null ? this._done : false;
              return Promise.resolve({
                value,
                done
              });
            }
            return this._reader.read().then(function(_ref) {
              var value2 = _ref.value, done2 = _ref.done;
              if (done2) {
                _this._done = true;
              } else if (_this._buffer === void 0) {
                _this._buffer = value2;
              } else {
                _this._buffer = concat(_this._buffer, value2);
              }
              return _this._readUntilEnoughDataOrDone(start, end);
            });
          }
        }, {
          key: "_getDataFromBuffer",
          value: function _getDataFromBuffer(start, end) {
            if (start > this._bufferOffset) {
              this._buffer = this._buffer.slice(start - this._bufferOffset);
              this._bufferOffset = start;
            }
            var hasAllDataBeenRead = len(this._buffer) === 0;
            if (this._done && hasAllDataBeenRead) {
              return null;
            }
            return this._buffer.slice(0, end - start);
          }
        }, {
          key: "close",
          value: function close() {
            if (this._reader.cancel) {
              this._reader.cancel();
            }
          }
        }]);
      })();
    }
  });

  // node_modules/tus-js-client/lib.esm/browser/fileReader.js
  function _typeof6(o) {
    "@babel/helpers - typeof";
    return _typeof6 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
      return typeof o2;
    } : function(o2) {
      return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
    }, _typeof6(o);
  }
  function _regeneratorRuntime2() {
    "use strict";
    _regeneratorRuntime2 = function _regeneratorRuntime3() {
      return e;
    };
    var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function(t2, e2, r2) {
      t2[e2] = r2.value;
    }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag";
    function define(t2, e2, r2) {
      return Object.defineProperty(t2, e2, { value: r2, enumerable: true, configurable: true, writable: true }), t2[e2];
    }
    try {
      define({}, "");
    } catch (t2) {
      define = function define2(t3, e2, r2) {
        return t3[e2] = r2;
      };
    }
    function wrap(t2, e2, r2, n2) {
      var i2 = e2 && e2.prototype instanceof Generator ? e2 : Generator, a2 = Object.create(i2.prototype), c2 = new Context(n2 || []);
      return o(a2, "_invoke", { value: makeInvokeMethod(t2, r2, c2) }), a2;
    }
    function tryCatch(t2, e2, r2) {
      try {
        return { type: "normal", arg: t2.call(e2, r2) };
      } catch (t3) {
        return { type: "throw", arg: t3 };
      }
    }
    e.wrap = wrap;
    var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {};
    function Generator() {
    }
    function GeneratorFunction() {
    }
    function GeneratorFunctionPrototype() {
    }
    var p = {};
    define(p, a, function() {
      return this;
    });
    var d = Object.getPrototypeOf, v = d && d(d(values([])));
    v && v !== r && n.call(v, a) && (p = v);
    var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p);
    function defineIteratorMethods(t2) {
      ["next", "throw", "return"].forEach(function(e2) {
        define(t2, e2, function(t3) {
          return this._invoke(e2, t3);
        });
      });
    }
    function AsyncIterator(t2, e2) {
      function invoke(r3, o2, i2, a2) {
        var c2 = tryCatch(t2[r3], t2, o2);
        if ("throw" !== c2.type) {
          var u2 = c2.arg, h2 = u2.value;
          return h2 && "object" == _typeof6(h2) && n.call(h2, "__await") ? e2.resolve(h2.__await).then(function(t3) {
            invoke("next", t3, i2, a2);
          }, function(t3) {
            invoke("throw", t3, i2, a2);
          }) : e2.resolve(h2).then(function(t3) {
            u2.value = t3, i2(u2);
          }, function(t3) {
            return invoke("throw", t3, i2, a2);
          });
        }
        a2(c2.arg);
      }
      var r2;
      o(this, "_invoke", { value: function value(t3, n2) {
        function callInvokeWithMethodAndArg() {
          return new e2(function(e3, r3) {
            invoke(t3, n2, e3, r3);
          });
        }
        return r2 = r2 ? r2.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg();
      } });
    }
    function makeInvokeMethod(e2, r2, n2) {
      var o2 = h;
      return function(i2, a2) {
        if (o2 === f) throw Error("Generator is already running");
        if (o2 === s) {
          if ("throw" === i2) throw a2;
          return { value: t, done: true };
        }
        for (n2.method = i2, n2.arg = a2; ; ) {
          var c2 = n2.delegate;
          if (c2) {
            var u2 = maybeInvokeDelegate(c2, n2);
            if (u2) {
              if (u2 === y) continue;
              return u2;
            }
          }
          if ("next" === n2.method) n2.sent = n2._sent = n2.arg;
          else if ("throw" === n2.method) {
            if (o2 === h) throw o2 = s, n2.arg;
            n2.dispatchException(n2.arg);
          } else "return" === n2.method && n2.abrupt("return", n2.arg);
          o2 = f;
          var p2 = tryCatch(e2, r2, n2);
          if ("normal" === p2.type) {
            if (o2 = n2.done ? s : l, p2.arg === y) continue;
            return { value: p2.arg, done: n2.done };
          }
          "throw" === p2.type && (o2 = s, n2.method = "throw", n2.arg = p2.arg);
        }
      };
    }
    function maybeInvokeDelegate(e2, r2) {
      var n2 = r2.method, o2 = e2.iterator[n2];
      if (o2 === t) return r2.delegate = null, "throw" === n2 && e2.iterator["return"] && (r2.method = "return", r2.arg = t, maybeInvokeDelegate(e2, r2), "throw" === r2.method) || "return" !== n2 && (r2.method = "throw", r2.arg = new TypeError("The iterator does not provide a '" + n2 + "' method")), y;
      var i2 = tryCatch(o2, e2.iterator, r2.arg);
      if ("throw" === i2.type) return r2.method = "throw", r2.arg = i2.arg, r2.delegate = null, y;
      var a2 = i2.arg;
      return a2 ? a2.done ? (r2[e2.resultName] = a2.value, r2.next = e2.nextLoc, "return" !== r2.method && (r2.method = "next", r2.arg = t), r2.delegate = null, y) : a2 : (r2.method = "throw", r2.arg = new TypeError("iterator result is not an object"), r2.delegate = null, y);
    }
    function pushTryEntry(t2) {
      var e2 = { tryLoc: t2[0] };
      1 in t2 && (e2.catchLoc = t2[1]), 2 in t2 && (e2.finallyLoc = t2[2], e2.afterLoc = t2[3]), this.tryEntries.push(e2);
    }
    function resetTryEntry(t2) {
      var e2 = t2.completion || {};
      e2.type = "normal", delete e2.arg, t2.completion = e2;
    }
    function Context(t2) {
      this.tryEntries = [{ tryLoc: "root" }], t2.forEach(pushTryEntry, this), this.reset(true);
    }
    function values(e2) {
      if (e2 || "" === e2) {
        var r2 = e2[a];
        if (r2) return r2.call(e2);
        if ("function" == typeof e2.next) return e2;
        if (!isNaN(e2.length)) {
          var o2 = -1, i2 = function next() {
            for (; ++o2 < e2.length; ) if (n.call(e2, o2)) return next.value = e2[o2], next.done = false, next;
            return next.value = t, next.done = true, next;
          };
          return i2.next = i2;
        }
      }
      throw new TypeError(_typeof6(e2) + " is not iterable");
    }
    return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: true }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: true }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function(t2) {
      var e2 = "function" == typeof t2 && t2.constructor;
      return !!e2 && (e2 === GeneratorFunction || "GeneratorFunction" === (e2.displayName || e2.name));
    }, e.mark = function(t2) {
      return Object.setPrototypeOf ? Object.setPrototypeOf(t2, GeneratorFunctionPrototype) : (t2.__proto__ = GeneratorFunctionPrototype, define(t2, u, "GeneratorFunction")), t2.prototype = Object.create(g), t2;
    }, e.awrap = function(t2) {
      return { __await: t2 };
    }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function() {
      return this;
    }), e.AsyncIterator = AsyncIterator, e.async = function(t2, r2, n2, o2, i2) {
      void 0 === i2 && (i2 = Promise);
      var a2 = new AsyncIterator(wrap(t2, r2, n2, o2), i2);
      return e.isGeneratorFunction(r2) ? a2 : a2.next().then(function(t3) {
        return t3.done ? t3.value : a2.next();
      });
    }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function() {
      return this;
    }), define(g, "toString", function() {
      return "[object Generator]";
    }), e.keys = function(t2) {
      var e2 = Object(t2), r2 = [];
      for (var n2 in e2) r2.push(n2);
      return r2.reverse(), function next() {
        for (; r2.length; ) {
          var t3 = r2.pop();
          if (t3 in e2) return next.value = t3, next.done = false, next;
        }
        return next.done = true, next;
      };
    }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e2) {
      if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = false, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e2) for (var r2 in this) "t" === r2.charAt(0) && n.call(this, r2) && !isNaN(+r2.slice(1)) && (this[r2] = t);
    }, stop: function stop() {
      this.done = true;
      var t2 = this.tryEntries[0].completion;
      if ("throw" === t2.type) throw t2.arg;
      return this.rval;
    }, dispatchException: function dispatchException(e2) {
      if (this.done) throw e2;
      var r2 = this;
      function handle(n2, o3) {
        return a2.type = "throw", a2.arg = e2, r2.next = n2, o3 && (r2.method = "next", r2.arg = t), !!o3;
      }
      for (var o2 = this.tryEntries.length - 1; o2 >= 0; --o2) {
        var i2 = this.tryEntries[o2], a2 = i2.completion;
        if ("root" === i2.tryLoc) return handle("end");
        if (i2.tryLoc <= this.prev) {
          var c2 = n.call(i2, "catchLoc"), u2 = n.call(i2, "finallyLoc");
          if (c2 && u2) {
            if (this.prev < i2.catchLoc) return handle(i2.catchLoc, true);
            if (this.prev < i2.finallyLoc) return handle(i2.finallyLoc);
          } else if (c2) {
            if (this.prev < i2.catchLoc) return handle(i2.catchLoc, true);
          } else {
            if (!u2) throw Error("try statement without catch or finally");
            if (this.prev < i2.finallyLoc) return handle(i2.finallyLoc);
          }
        }
      }
    }, abrupt: function abrupt(t2, e2) {
      for (var r2 = this.tryEntries.length - 1; r2 >= 0; --r2) {
        var o2 = this.tryEntries[r2];
        if (o2.tryLoc <= this.prev && n.call(o2, "finallyLoc") && this.prev < o2.finallyLoc) {
          var i2 = o2;
          break;
        }
      }
      i2 && ("break" === t2 || "continue" === t2) && i2.tryLoc <= e2 && e2 <= i2.finallyLoc && (i2 = null);
      var a2 = i2 ? i2.completion : {};
      return a2.type = t2, a2.arg = e2, i2 ? (this.method = "next", this.next = i2.finallyLoc, y) : this.complete(a2);
    }, complete: function complete(t2, e2) {
      if ("throw" === t2.type) throw t2.arg;
      return "break" === t2.type || "continue" === t2.type ? this.next = t2.arg : "return" === t2.type ? (this.rval = this.arg = t2.arg, this.method = "return", this.next = "end") : "normal" === t2.type && e2 && (this.next = e2), y;
    }, finish: function finish(t2) {
      for (var e2 = this.tryEntries.length - 1; e2 >= 0; --e2) {
        var r2 = this.tryEntries[e2];
        if (r2.finallyLoc === t2) return this.complete(r2.completion, r2.afterLoc), resetTryEntry(r2), y;
      }
    }, "catch": function _catch(t2) {
      for (var e2 = this.tryEntries.length - 1; e2 >= 0; --e2) {
        var r2 = this.tryEntries[e2];
        if (r2.tryLoc === t2) {
          var n2 = r2.completion;
          if ("throw" === n2.type) {
            var o2 = n2.arg;
            resetTryEntry(r2);
          }
          return o2;
        }
      }
      throw Error("illegal catch attempt");
    }, delegateYield: function delegateYield(e2, r2, n2) {
      return this.delegate = { iterator: values(e2), resultName: r2, nextLoc: n2 }, "next" === this.method && (this.arg = t), y;
    } }, e;
  }
  function asyncGeneratorStep2(gen, resolve, reject, _next, _throw, key, arg) {
    try {
      var info = gen[key](arg);
      var value = info.value;
    } catch (error) {
      reject(error);
      return;
    }
    if (info.done) {
      resolve(value);
    } else {
      Promise.resolve(value).then(_next, _throw);
    }
  }
  function _asyncToGenerator2(fn) {
    return function() {
      var self2 = this, args = arguments;
      return new Promise(function(resolve, reject) {
        var gen = fn.apply(self2, args);
        function _next(value) {
          asyncGeneratorStep2(gen, resolve, reject, _next, _throw, "next", value);
        }
        function _throw(err) {
          asyncGeneratorStep2(gen, resolve, reject, _next, _throw, "throw", err);
        }
        _next(void 0);
      });
    };
  }
  function _classCallCheck6(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function _defineProperties6(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, _toPropertyKey6(descriptor.key), descriptor);
    }
  }
  function _createClass6(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties6(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties6(Constructor, staticProps);
    Object.defineProperty(Constructor, "prototype", { writable: false });
    return Constructor;
  }
  function _toPropertyKey6(t) {
    var i = _toPrimitive6(t, "string");
    return "symbol" == _typeof6(i) ? i : i + "";
  }
  function _toPrimitive6(t, r) {
    if ("object" != _typeof6(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != _typeof6(i)) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  var FileReader2;
  var init_fileReader = __esm({
    "node_modules/tus-js-client/lib.esm/browser/fileReader.js"() {
      init_isReactNative();
      init_uriToBlob();
      init_FileSource();
      init_StreamSource();
      FileReader2 = /* @__PURE__ */ (function() {
        function FileReader3() {
          _classCallCheck6(this, FileReader3);
        }
        return _createClass6(FileReader3, [{
          key: "openFile",
          value: (function() {
            var _openFile = _asyncToGenerator2(/* @__PURE__ */ _regeneratorRuntime2().mark(function _callee(input, chunkSize) {
              var blob;
              return _regeneratorRuntime2().wrap(function _callee$(_context) {
                while (1) switch (_context.prev = _context.next) {
                  case 0:
                    if (!(isReactNative_default() && input && typeof input.uri !== "undefined")) {
                      _context.next = 11;
                      break;
                    }
                    _context.prev = 1;
                    _context.next = 4;
                    return uriToBlob(input.uri);
                  case 4:
                    blob = _context.sent;
                    return _context.abrupt("return", new FileSource(blob));
                  case 8:
                    _context.prev = 8;
                    _context.t0 = _context["catch"](1);
                    throw new Error("tus: cannot fetch `file.uri` as Blob, make sure the uri is correct and accessible. ".concat(_context.t0));
                  case 11:
                    if (!(typeof input.slice === "function" && typeof input.size !== "undefined")) {
                      _context.next = 13;
                      break;
                    }
                    return _context.abrupt("return", Promise.resolve(new FileSource(input)));
                  case 13:
                    if (!(typeof input.read === "function")) {
                      _context.next = 18;
                      break;
                    }
                    chunkSize = Number(chunkSize);
                    if (Number.isFinite(chunkSize)) {
                      _context.next = 17;
                      break;
                    }
                    return _context.abrupt("return", Promise.reject(new Error("cannot create source for stream without a finite value for the `chunkSize` option")));
                  case 17:
                    return _context.abrupt("return", Promise.resolve(new StreamSource(input, chunkSize)));
                  case 18:
                    return _context.abrupt("return", Promise.reject(new Error("source object may only be an instance of File, Blob, or Reader in this environment")));
                  case 19:
                  case "end":
                    return _context.stop();
                }
              }, _callee, null, [[1, 8]]);
            }));
            function openFile(_x, _x2) {
              return _openFile.apply(this, arguments);
            }
            return openFile;
          })()
        }]);
      })();
    }
  });

  // node_modules/tus-js-client/lib.esm/browser/fileSignature.js
  function fingerprint(file, options) {
    if (isReactNative_default()) {
      return Promise.resolve(reactNativeFingerprint(file, options));
    }
    return Promise.resolve(["tus-br", file.name, file.type, file.size, file.lastModified, options.endpoint].join("-"));
  }
  function reactNativeFingerprint(file, options) {
    var exifHash = file.exif ? hashCode(JSON.stringify(file.exif)) : "noexif";
    return ["tus-rn", file.name || "noname", file.size || "nosize", exifHash, options.endpoint].join("/");
  }
  function hashCode(str) {
    var hash = 0;
    if (str.length === 0) {
      return hash;
    }
    for (var i = 0; i < str.length; i++) {
      var _char = str.charCodeAt(i);
      hash = (hash << 5) - hash + _char;
      hash &= hash;
    }
    return hash;
  }
  var init_fileSignature = __esm({
    "node_modules/tus-js-client/lib.esm/browser/fileSignature.js"() {
      init_isReactNative();
    }
  });

  // node_modules/tus-js-client/lib.esm/browser/httpStack.js
  function _typeof7(o) {
    "@babel/helpers - typeof";
    return _typeof7 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
      return typeof o2;
    } : function(o2) {
      return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
    }, _typeof7(o);
  }
  function _classCallCheck7(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function _defineProperties7(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, _toPropertyKey7(descriptor.key), descriptor);
    }
  }
  function _createClass7(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties7(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties7(Constructor, staticProps);
    Object.defineProperty(Constructor, "prototype", { writable: false });
    return Constructor;
  }
  function _toPropertyKey7(t) {
    var i = _toPrimitive7(t, "string");
    return "symbol" == _typeof7(i) ? i : i + "";
  }
  function _toPrimitive7(t, r) {
    if ("object" != _typeof7(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != _typeof7(i)) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  var XHRHttpStack, Request, Response;
  var init_httpStack = __esm({
    "node_modules/tus-js-client/lib.esm/browser/httpStack.js"() {
      XHRHttpStack = /* @__PURE__ */ (function() {
        function XHRHttpStack2() {
          _classCallCheck7(this, XHRHttpStack2);
        }
        return _createClass7(XHRHttpStack2, [{
          key: "createRequest",
          value: function createRequest(method, url) {
            return new Request(method, url);
          }
        }, {
          key: "getName",
          value: function getName() {
            return "XHRHttpStack";
          }
        }]);
      })();
      Request = /* @__PURE__ */ (function() {
        function Request2(method, url) {
          _classCallCheck7(this, Request2);
          this._xhr = new XMLHttpRequest();
          this._xhr.open(method, url, true);
          this._method = method;
          this._url = url;
          this._headers = {};
        }
        return _createClass7(Request2, [{
          key: "getMethod",
          value: function getMethod() {
            return this._method;
          }
        }, {
          key: "getURL",
          value: function getURL() {
            return this._url;
          }
        }, {
          key: "setHeader",
          value: function setHeader(header, value) {
            this._xhr.setRequestHeader(header, value);
            this._headers[header] = value;
          }
        }, {
          key: "getHeader",
          value: function getHeader(header) {
            return this._headers[header];
          }
        }, {
          key: "setProgressHandler",
          value: function setProgressHandler(progressHandler) {
            if (!("upload" in this._xhr)) {
              return;
            }
            this._xhr.upload.onprogress = function(e) {
              if (!e.lengthComputable) {
                return;
              }
              progressHandler(e.loaded);
            };
          }
        }, {
          key: "send",
          value: function send() {
            var _this = this;
            var body = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : null;
            return new Promise(function(resolve, reject) {
              _this._xhr.onload = function() {
                resolve(new Response(_this._xhr));
              };
              _this._xhr.onerror = function(err) {
                reject(err);
              };
              _this._xhr.send(body);
            });
          }
        }, {
          key: "abort",
          value: function abort() {
            this._xhr.abort();
            return Promise.resolve();
          }
        }, {
          key: "getUnderlyingObject",
          value: function getUnderlyingObject() {
            return this._xhr;
          }
        }]);
      })();
      Response = /* @__PURE__ */ (function() {
        function Response2(xhr) {
          _classCallCheck7(this, Response2);
          this._xhr = xhr;
        }
        return _createClass7(Response2, [{
          key: "getStatus",
          value: function getStatus() {
            return this._xhr.status;
          }
        }, {
          key: "getHeader",
          value: function getHeader(header) {
            return this._xhr.getResponseHeader(header);
          }
        }, {
          key: "getBody",
          value: function getBody() {
            return this._xhr.responseText;
          }
        }, {
          key: "getUnderlyingObject",
          value: function getUnderlyingObject() {
            return this._xhr;
          }
        }]);
      })();
    }
  });

  // node_modules/tus-js-client/lib.esm/browser/urlStorage.js
  function _typeof8(o) {
    "@babel/helpers - typeof";
    return _typeof8 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
      return typeof o2;
    } : function(o2) {
      return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
    }, _typeof8(o);
  }
  function _classCallCheck8(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function _defineProperties8(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, _toPropertyKey8(descriptor.key), descriptor);
    }
  }
  function _createClass8(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties8(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties8(Constructor, staticProps);
    Object.defineProperty(Constructor, "prototype", { writable: false });
    return Constructor;
  }
  function _toPropertyKey8(t) {
    var i = _toPrimitive8(t, "string");
    return "symbol" == _typeof8(i) ? i : i + "";
  }
  function _toPrimitive8(t, r) {
    if ("object" != _typeof8(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != _typeof8(i)) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  var hasStorage, key, originalValue, canStoreURLs, WebStorageUrlStorage;
  var init_urlStorage = __esm({
    "node_modules/tus-js-client/lib.esm/browser/urlStorage.js"() {
      hasStorage = false;
      try {
        hasStorage = "localStorage" in window;
        key = "tusSupport";
        originalValue = localStorage.getItem(key);
        localStorage.setItem(key, originalValue);
        if (originalValue === null) localStorage.removeItem(key);
      } catch (e) {
        if (e.code === e.SECURITY_ERR || e.code === e.QUOTA_EXCEEDED_ERR) {
          hasStorage = false;
        } else {
          throw e;
        }
      }
      canStoreURLs = hasStorage;
      WebStorageUrlStorage = /* @__PURE__ */ (function() {
        function WebStorageUrlStorage2() {
          _classCallCheck8(this, WebStorageUrlStorage2);
        }
        return _createClass8(WebStorageUrlStorage2, [{
          key: "findAllUploads",
          value: function findAllUploads() {
            var results = this._findEntries("tus::");
            return Promise.resolve(results);
          }
        }, {
          key: "findUploadsByFingerprint",
          value: function findUploadsByFingerprint(fingerprint2) {
            var results = this._findEntries("tus::".concat(fingerprint2, "::"));
            return Promise.resolve(results);
          }
        }, {
          key: "removeUpload",
          value: function removeUpload(urlStorageKey) {
            localStorage.removeItem(urlStorageKey);
            return Promise.resolve();
          }
        }, {
          key: "addUpload",
          value: function addUpload(fingerprint2, upload) {
            var id = Math.round(Math.random() * 1e12);
            var key = "tus::".concat(fingerprint2, "::").concat(id);
            localStorage.setItem(key, JSON.stringify(upload));
            return Promise.resolve(key);
          }
        }, {
          key: "_findEntries",
          value: function _findEntries(prefix) {
            var results = [];
            for (var i = 0; i < localStorage.length; i++) {
              var _key = localStorage.key(i);
              if (_key.indexOf(prefix) !== 0) continue;
              try {
                var upload = JSON.parse(localStorage.getItem(_key));
                upload.urlStorageKey = _key;
                results.push(upload);
              } catch (_e) {
              }
            }
            return results;
          }
        }]);
      })();
    }
  });

  // node_modules/tus-js-client/lib.esm/browser/index.js
  function _typeof9(o) {
    "@babel/helpers - typeof";
    return _typeof9 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o2) {
      return typeof o2;
    } : function(o2) {
      return o2 && "function" == typeof Symbol && o2.constructor === Symbol && o2 !== Symbol.prototype ? "symbol" : typeof o2;
    }, _typeof9(o);
  }
  function _classCallCheck9(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }
  function _defineProperties9(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, _toPropertyKey9(descriptor.key), descriptor);
    }
  }
  function _createClass9(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties9(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties9(Constructor, staticProps);
    Object.defineProperty(Constructor, "prototype", { writable: false });
    return Constructor;
  }
  function _callSuper2(t, o, e) {
    return o = _getPrototypeOf2(o), _possibleConstructorReturn2(t, _isNativeReflectConstruct2() ? Reflect.construct(o, e || [], _getPrototypeOf2(t).constructor) : o.apply(t, e));
  }
  function _possibleConstructorReturn2(self2, call) {
    if (call && (_typeof9(call) === "object" || typeof call === "function")) {
      return call;
    } else if (call !== void 0) {
      throw new TypeError("Derived constructors may only return object or undefined");
    }
    return _assertThisInitialized2(self2);
  }
  function _assertThisInitialized2(self2) {
    if (self2 === void 0) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self2;
  }
  function _isNativeReflectConstruct2() {
    try {
      var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch (t2) {
    }
    return (_isNativeReflectConstruct2 = function _isNativeReflectConstruct3() {
      return !!t;
    })();
  }
  function _getPrototypeOf2(o) {
    _getPrototypeOf2 = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf3(o2) {
      return o2.__proto__ || Object.getPrototypeOf(o2);
    };
    return _getPrototypeOf2(o);
  }
  function _inherits2(subClass, superClass) {
    if (typeof superClass !== "function" && superClass !== null) {
      throw new TypeError("Super expression must either be null or a function");
    }
    subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } });
    Object.defineProperty(subClass, "prototype", { writable: false });
    if (superClass) _setPrototypeOf2(subClass, superClass);
  }
  function _setPrototypeOf2(o, p) {
    _setPrototypeOf2 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf3(o2, p2) {
      o2.__proto__ = p2;
      return o2;
    };
    return _setPrototypeOf2(o, p);
  }
  function ownKeys2(e, r) {
    var t = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var o = Object.getOwnPropertySymbols(e);
      r && (o = o.filter(function(r2) {
        return Object.getOwnPropertyDescriptor(e, r2).enumerable;
      })), t.push.apply(t, o);
    }
    return t;
  }
  function _objectSpread2(e) {
    for (var r = 1; r < arguments.length; r++) {
      var t = null != arguments[r] ? arguments[r] : {};
      r % 2 ? ownKeys2(Object(t), true).forEach(function(r2) {
        _defineProperty2(e, r2, t[r2]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys2(Object(t)).forEach(function(r2) {
        Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
      });
    }
    return e;
  }
  function _defineProperty2(obj, key, value) {
    key = _toPropertyKey9(key);
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  function _toPropertyKey9(t) {
    var i = _toPrimitive9(t, "string");
    return "symbol" == _typeof9(i) ? i : i + "";
  }
  function _toPrimitive9(t, r) {
    if ("object" != _typeof9(t) || !t) return t;
    var e = t[Symbol.toPrimitive];
    if (void 0 !== e) {
      var i = e.call(t, r || "default");
      if ("object" != _typeof9(i)) return i;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return ("string" === r ? String : Number)(t);
  }
  var defaultOptions3, Upload, isSupported;
  var init_browser = __esm({
    "node_modules/tus-js-client/lib.esm/browser/index.js"() {
      init_error();
      init_logger();
      init_noopUrlStorage();
      init_upload();
      init_fileReader();
      init_fileSignature();
      init_httpStack();
      init_urlStorage();
      defaultOptions3 = _objectSpread2(_objectSpread2({}, upload_default.defaultOptions), {}, {
        httpStack: new XHRHttpStack(),
        fileReader: new FileReader2(),
        urlStorage: canStoreURLs ? new WebStorageUrlStorage() : new NoopUrlStorage(),
        fingerprint
      });
      Upload = /* @__PURE__ */ (function(_BaseUpload) {
        function Upload2() {
          var file = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : null;
          var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
          _classCallCheck9(this, Upload2);
          options = _objectSpread2(_objectSpread2({}, defaultOptions3), options);
          return _callSuper2(this, Upload2, [file, options]);
        }
        _inherits2(Upload2, _BaseUpload);
        return _createClass9(Upload2, null, [{
          key: "terminate",
          value: function terminate(url) {
            var options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
            options = _objectSpread2(_objectSpread2({}, defaultOptions3), options);
            return upload_default.terminate(url, options);
          }
        }]);
      })(upload_default);
      isSupported = typeof XMLHttpRequest === "function" && typeof Blob === "function" && typeof Blob.prototype.slice === "function";
    }
  });

  // node_modules/@uppy/tus/package.json
  var package_default3;
  var init_package3 = __esm({
    "node_modules/@uppy/tus/package.json"() {
      package_default3 = {
        name: "@uppy/tus",
        description: "Resumable uploads for Uppy using Tus.io",
        version: "5.1.1",
        license: "MIT",
        type: "module",
        sideEffects: false,
        scripts: {
          build: "tsc --build tsconfig.build.json",
          typecheck: "tsc --build",
          test: "vitest run --environment=jsdom --silent='passed-only'"
        },
        keywords: [
          "file uploader",
          "uppy",
          "uppy-plugin",
          "upload",
          "resumable",
          "tus"
        ],
        homepage: "https://uppy.io",
        bugs: {
          url: "https://github.com/transloadit/uppy/issues"
        },
        repository: {
          type: "git",
          url: "git+https://github.com/transloadit/uppy.git"
        },
        files: [
          "src",
          "lib",
          "dist",
          "CHANGELOG.md"
        ],
        exports: {
          ".": "./lib/index.js",
          "./package.json": "./package.json"
        },
        dependencies: {
          "@uppy/companion-client": "^5.1.1",
          "@uppy/utils": "^7.1.5",
          "tus-js-client": "^4.2.3"
        },
        devDependencies: {
          "@uppy/core": "^5.2.0",
          jsdom: "^26.1.0",
          typescript: "^5.8.3",
          vitest: "^3.2.4"
        },
        peerDependencies: {
          "@uppy/core": "^5.2.0"
        }
      };
    }
  });

  // node_modules/@uppy/tus/lib/getFingerprint.js
  function isCordova3() {
    return typeof window !== "undefined" && // @ts-expect-error may exist
    (typeof window.PhoneGap !== "undefined" || // @ts-expect-error may exist
    typeof window.Cordova !== "undefined" || // @ts-expect-error may exist
    typeof window.cordova !== "undefined");
  }
  function isReactNative3() {
    return typeof navigator !== "undefined" && typeof navigator.product === "string" && navigator.product.toLowerCase() === "reactnative";
  }
  function getFingerprint(uppyFile) {
    return (file, options) => {
      if (isCordova3() || isReactNative3()) {
        return defaultOptions3.fingerprint(file, options);
      }
      const uppyFingerprint = ["tus", uppyFile.id, options.endpoint].join("-");
      return Promise.resolve(uppyFingerprint);
    };
  }
  var init_getFingerprint = __esm({
    "node_modules/@uppy/tus/lib/getFingerprint.js"() {
      init_browser();
    }
  });

  // node_modules/@uppy/tus/lib/index.js
  var tusDefaultOptions, defaultOptions4, _retryDelayIterator, _Tus_instances, uploadLocalFile_fn, getCompanionClientArgs_fn, uploadFiles_fn, _handleUpload, Tus;
  var init_lib4 = __esm({
    "node_modules/@uppy/tus/lib/index.js"() {
      init_lib3();
      init_lib();
      init_browser();
      init_package3();
      init_getFingerprint();
      tusDefaultOptions = {
        endpoint: "",
        uploadUrl: null,
        metadata: {},
        uploadSize: null,
        onProgress: null,
        onChunkComplete: null,
        onSuccess: null,
        onError: null,
        overridePatchMethod: false,
        headers: {},
        addRequestId: false,
        chunkSize: Infinity,
        retryDelays: [100, 1e3, 3e3, 5e3],
        parallelUploads: 1,
        removeFingerprintOnSuccess: false,
        uploadLengthDeferred: false,
        uploadDataDuringCreation: false
      };
      defaultOptions4 = {
        limit: 20,
        retryDelays: tusDefaultOptions.retryDelays,
        withCredentials: false,
        allowedMetaFields: true
      };
      Tus = class extends BasePlugin {
        constructor(uppy, opts) {
          super(uppy, { ...defaultOptions4, ...opts });
          __privateAdd(this, _Tus_instances);
          __privateAdd(this, _retryDelayIterator);
          __publicField(this, "requests");
          __publicField(this, "uploaders");
          __publicField(this, "uploaderEvents");
          __privateAdd(this, _handleUpload, async (fileIDs) => {
            if (fileIDs.length === 0) {
              this.uppy.log("[Tus] No files to upload");
              return;
            }
            if (this.opts.limit === 0) {
              this.uppy.log("[Tus] When uploading multiple files at once, consider setting the `limit` option (to `10` for example), to limit the number of concurrent uploads, which helps prevent memory and network issues: https://uppy.io/docs/tus/#limit-0", "warning");
            }
            this.uppy.log("[Tus] Uploading...");
            const filesToUpload = this.uppy.getFilesByIds(fileIDs);
            await __privateMethod(this, _Tus_instances, uploadFiles_fn).call(this, filesToUpload);
          });
          this.type = "uploader";
          this.id = this.opts.id || "Tus";
          if (opts?.allowedMetaFields === void 0 && "metaFields" in this.opts) {
            throw new Error("The `metaFields` option has been renamed to `allowedMetaFields`.");
          }
          if ("autoRetry" in opts) {
            throw new Error("The `autoRetry` option was deprecated and has been removed.");
          }
          this.requests = this.opts.rateLimitedQueue ?? new RateLimitedQueue(this.opts.limit);
          __privateSet(this, _retryDelayIterator, this.opts.retryDelays?.values());
          this.uploaders = /* @__PURE__ */ Object.create(null);
          this.uploaderEvents = /* @__PURE__ */ Object.create(null);
        }
        /**
         * Clean up all references for a file's upload: the tus.Upload instance,
         * any events related to the file, and the Companion WebSocket connection.
         */
        resetUploaderReferences(fileID, opts) {
          const uploader = this.uploaders[fileID];
          if (uploader) {
            uploader.abort();
            if (opts?.abort) {
              uploader.abort(true);
            }
            this.uploaders[fileID] = null;
          }
          if (this.uploaderEvents[fileID]) {
            this.uploaderEvents[fileID].remove();
            this.uploaderEvents[fileID] = null;
          }
        }
        /**
         * Store the uploadUrl on the file options, so that when Golden Retriever
         * restores state, we will continue uploading to the correct URL.
         */
        onReceiveUploadUrl(file, uploadURL) {
          const currentFile = this.uppy.getFile(file.id);
          if (!currentFile)
            return;
          if (!currentFile.tus || currentFile.tus.uploadUrl !== uploadURL) {
            this.uppy.log("[Tus] Storing upload url");
            this.uppy.setFileState(currentFile.id, {
              tus: { ...currentFile.tus, uploadUrl: uploadURL }
            });
          }
        }
        install() {
          this.uppy.setState({
            capabilities: {
              ...this.uppy.getState().capabilities,
              resumableUploads: true
            }
          });
          this.uppy.addUploader(__privateGet(this, _handleUpload));
        }
        uninstall() {
          this.uppy.setState({
            capabilities: {
              ...this.uppy.getState().capabilities,
              resumableUploads: false
            }
          });
          this.uppy.removeUploader(__privateGet(this, _handleUpload));
        }
      };
      _retryDelayIterator = new WeakMap();
      _Tus_instances = new WeakSet();
      uploadLocalFile_fn = async function(file) {
        this.resetUploaderReferences(file.id);
        return new Promise((resolve, reject) => {
          let queuedRequest;
          let qRequest;
          let upload;
          const opts = {
            ...this.opts,
            ...file.tus || {}
          };
          if (typeof opts.headers === "function") {
            opts.headers = opts.headers(file);
          }
          const { onShouldRetry, onBeforeRequest, ...commonOpts } = opts;
          const uploadOptions = {
            ...tusDefaultOptions,
            ...commonOpts
          };
          uploadOptions.fingerprint = getFingerprint(file);
          uploadOptions.onBeforeRequest = async (req) => {
            const xhr = req.getUnderlyingObject();
            if (xhr) {
              xhr.withCredentials = !!opts.withCredentials;
            }
            let userProvidedPromise;
            if (typeof onBeforeRequest === "function") {
              userProvidedPromise = onBeforeRequest(req, file);
            }
            if (hasProperty(queuedRequest, "shouldBeRequeued")) {
              if (!queuedRequest.shouldBeRequeued)
                return Promise.reject();
              let done;
              const p = new Promise((res) => {
                done = res;
              });
              queuedRequest = this.requests.run(() => {
                if (file.isPaused) {
                  queuedRequest.abort();
                }
                done();
                return () => {
                };
              });
              await Promise.all([p, userProvidedPromise]);
              return void 0;
            }
            return userProvidedPromise;
          };
          uploadOptions.onError = (err) => {
            this.uppy.log(err);
            const xhr = err.originalRequest != null ? err.originalRequest.getUnderlyingObject() : null;
            if (isNetworkError_default(xhr)) {
              err = new NetworkError_default(err, xhr);
            }
            this.resetUploaderReferences(file.id);
            queuedRequest?.abort();
            if (typeof opts.onError === "function") {
              opts.onError(err);
            }
            reject(err);
          };
          uploadOptions.onProgress = (bytesUploaded, bytesTotal) => {
            this.onReceiveUploadUrl(file, upload.url);
            if (typeof opts.onProgress === "function") {
              opts.onProgress(bytesUploaded, bytesTotal);
            }
            const latestFile = this.uppy.getFile(file.id);
            this.uppy.emit("upload-progress", latestFile, {
              uploadStarted: latestFile.progress.uploadStarted ?? 0,
              bytesUploaded,
              bytesTotal
            });
          };
          uploadOptions.onSuccess = (payload) => {
            const uploadResp = {
              uploadURL: upload.url ?? void 0,
              status: 200,
              body: {
                // We have to put `as XMLHttpRequest` because tus-js-client
                // returns `any`, as the type differs in Node.js and the browser.
                // In the browser it's always `XMLHttpRequest`.
                xhr: payload.lastResponse.getUnderlyingObject()
                // Body extends Record<string, unknown> and thus `xhr` is not known
                // but we export the `TusBody` type, which people pass as a generic into the Uppy class,
                // so on the implementer side it works as expected.
              }
            };
            this.uppy.emit("upload-success", this.uppy.getFile(file.id), uploadResp);
            this.resetUploaderReferences(file.id);
            queuedRequest.done();
            if (upload.url) {
              this.uppy.log(`Download ${upload.url}`);
            }
            if (typeof opts.onSuccess === "function") {
              opts.onSuccess(payload);
            }
            resolve(upload);
          };
          const defaultOnShouldRetry2 = (err) => {
            const status = err?.originalResponse?.getStatus();
            if (status === 429) {
              if (!this.requests.isPaused) {
                const next = __privateGet(this, _retryDelayIterator)?.next();
                if (next == null || next.done) {
                  return false;
                }
                this.requests.rateLimit(next.value);
              }
            } else if (status != null && status >= 400 && status < 500 && status !== 409 && status !== 423) {
              return false;
            } else if (typeof navigator !== "undefined" && navigator.onLine === false) {
              if (!this.requests.isPaused) {
                this.requests.pause();
                window.addEventListener("online", () => {
                  this.requests.resume();
                }, { once: true });
              }
            }
            queuedRequest.abort();
            queuedRequest = {
              shouldBeRequeued: true,
              abort() {
                this.shouldBeRequeued = false;
              },
              done() {
                throw new Error("Cannot mark a queued request as done: this indicates a bug");
              },
              fn() {
                throw new Error("Cannot run a queued request: this indicates a bug");
              }
            };
            return true;
          };
          if (onShouldRetry != null) {
            uploadOptions.onShouldRetry = (error, retryAttempt) => onShouldRetry(error, retryAttempt, opts, defaultOnShouldRetry2);
          } else {
            uploadOptions.onShouldRetry = defaultOnShouldRetry2;
          }
          const copyProp = (obj, srcProp, destProp) => {
            if (hasProperty(obj, srcProp) && !hasProperty(obj, destProp)) {
              obj[destProp] = obj[srcProp];
            }
          };
          const meta = {};
          const allowedMetaFields = getAllowedMetaFields(opts.allowedMetaFields, file.meta);
          allowedMetaFields.forEach((item) => {
            meta[item] = String(file.meta[item]);
          });
          copyProp(meta, "type", "filetype");
          copyProp(meta, "name", "filename");
          uploadOptions.metadata = meta;
          if (file.data == null)
            throw new Error("File data is empty");
          upload = new Upload(file.data, uploadOptions);
          this.uploaders[file.id] = upload;
          const eventManager = new EventManager(this.uppy);
          this.uploaderEvents[file.id] = eventManager;
          qRequest = () => {
            if (!file.isPaused) {
              upload.start();
            }
            return () => {
            };
          };
          upload.findPreviousUploads().then((previousUploads) => {
            const previousUpload = previousUploads[0];
            if (previousUpload) {
              this.uppy.log(`[Tus] Resuming upload of ${file.id} started at ${previousUpload.creationTime}`);
              upload.resumeFromPreviousUpload(previousUpload);
            }
            queuedRequest = this.requests.run(qRequest);
          });
          eventManager.onFileRemove(file.id, (targetFileID) => {
            queuedRequest.abort();
            this.resetUploaderReferences(file.id, { abort: !!upload.url });
            resolve(`upload ${targetFileID} was removed`);
          });
          eventManager.onPause(file.id, (isPaused) => {
            queuedRequest.abort();
            if (isPaused) {
              upload.abort();
            } else {
              queuedRequest = this.requests.run(qRequest);
            }
          });
          eventManager.onPauseAll(file.id, () => {
            queuedRequest.abort();
            upload.abort();
          });
          eventManager.onCancelAll(file.id, () => {
            queuedRequest.abort();
            this.resetUploaderReferences(file.id, { abort: !!upload.url });
            resolve(`upload ${file.id} was canceled`);
          });
          eventManager.onResumeAll(file.id, () => {
            queuedRequest.abort();
            if (file.error) {
              upload.abort();
            }
            queuedRequest = this.requests.run(qRequest);
          });
        }).catch((err) => {
          this.uppy.emit("upload-error", file, err);
          throw err;
        });
      };
      getCompanionClientArgs_fn = function(file) {
        const opts = { ...this.opts };
        if (file.tus) {
          Object.assign(opts, file.tus);
        }
        if (typeof opts.headers === "function") {
          opts.headers = opts.headers(file);
        }
        return {
          ..."remote" in file && file.remote.body,
          endpoint: opts.endpoint,
          uploadUrl: opts.uploadUrl,
          protocol: "tus",
          size: file.data.size,
          headers: opts.headers,
          metadata: file.meta
        };
      };
      uploadFiles_fn = async function(files) {
        const filesFiltered = filterFilesToUpload(files);
        const filesToEmit = filterFilesToEmitUploadStarted(filesFiltered);
        this.uppy.emit("upload-start", filesToEmit);
        await Promise.allSettled(filesFiltered.map((file) => {
          if (file.isRemote) {
            const getQueue = () => this.requests;
            const controller = new AbortController();
            const removedHandler = (removedFile) => {
              if (removedFile.id === file.id)
                controller.abort();
            };
            this.uppy.on("file-removed", removedHandler);
            const uploadPromise = this.uppy.getRequestClientForFile(file).uploadRemoteFile(file, __privateMethod(this, _Tus_instances, getCompanionClientArgs_fn).call(this, file), {
              signal: controller.signal,
              getQueue
            });
            this.requests.wrapSyncFunction(() => {
              this.uppy.off("file-removed", removedHandler);
            }, { priority: -1 })();
            return uploadPromise;
          }
          return __privateMethod(this, _Tus_instances, uploadLocalFile_fn).call(this, file);
        }));
      };
      _handleUpload = new WeakMap();
      __publicField(Tus, "VERSION", package_default3.version);
    }
  });

  // renderer/app.js
  var require_app = __commonJS({
    "renderer/app.js"() {
      init_lib3();
      init_lib4();
      function $(id) {
        return document.getElementById(id);
      }
      function formatBytes(n) {
        if (n == null) return "\u2014";
        const units = ["B", "KB", "MB", "GB", "TB"];
        let i = 0;
        let x = Number(n);
        while (x >= 1024 && i < units.length - 1) {
          x /= 1024;
          i++;
        }
        return `${x.toFixed(i === 0 ? 0 : 2)} ${units[i]}`;
      }
      function getSavedPin() {
        return localStorage.getItem("share_pin") || "";
      }
      function setSavedPin(pin) {
        localStorage.setItem("share_pin", pin);
      }
      async function fetchInfo() {
        const r = await fetch("/api/info");
        if (!r.ok) throw new Error("Failed /api/info");
        return r.json();
      }
      async function fetchFiles(pin) {
        const r = await fetch("/api/files", { headers: { "x-share-pin": pin } });
        if (!r.ok) throw new Error("Failed /api/files");
        return r.json();
      }
      function setStatus(txt) {
        $("status").textContent = txt;
      }
      function renderFiles(files, pin) {
        const root = $("files");
        root.innerHTML = "";
        for (const f of files) {
          const el = document.createElement("div");
          el.className = "item";
          const left = document.createElement("div");
          left.style.minWidth = "0";
          const name = document.createElement("div");
          name.className = "name";
          name.textContent = f.name || f.id;
          const meta = document.createElement("div");
          meta.className = "meta";
          meta.textContent = `${formatBytes(f.size)}${f.isDone ? "" : " (uploading\u2026)"} \xB7 id=${f.id}`;
          left.appendChild(name);
          left.appendChild(meta);
          const btn = document.createElement("button");
          btn.textContent = "Download";
          btn.disabled = !f.isDone;
          btn.onclick = async () => {
            try {
              const r = await fetch("/api/download-token", {
                method: "POST",
                headers: { "Content-Type": "application/json", "x-share-pin": pin },
                body: JSON.stringify({ id: f.id })
              });
              if (!r.ok) throw new Error("Failed to get token");
              const { token } = await r.json();
              const url = `/download/${encodeURIComponent(f.id)}?token=${encodeURIComponent(token)}`;
              window.open(url, "_blank");
            } catch (e) {
              alert(`Gagal membuat link download: ${String(e)}`);
            }
          };
          el.appendChild(left);
          el.appendChild(btn);
          root.appendChild(el);
        }
      }
      function renderUploadRow(name, prog) {
        const root = $("uploadList");
        const el = document.createElement("div");
        el.className = "item";
        const left = document.createElement("div");
        left.style.minWidth = "0";
        const nm = document.createElement("div");
        nm.className = "name";
        nm.textContent = name;
        const meta = document.createElement("div");
        meta.className = "meta";
        meta.textContent = prog;
        left.appendChild(nm);
        left.appendChild(meta);
        el.appendChild(left);
        root.prepend(el);
        return meta;
      }
      async function main() {
        const info = await fetchInfo();
        $("baseUrl").textContent = info.baseUrl;
        if (window.desktopApi?.getPin) {
          const p = await window.desktopApi.getPin();
          $("pin").textContent = p;
          $("pinNote").textContent = "PIN ini dibutuhkan untuk upload/download.";
          $("pickFolder").style.display = "inline-block";
        } else {
          $("pin").textContent = "\u2014";
          $("pinNote").textContent = "Buka di desktop app untuk melihat PIN.";
        }
        $("qr").src = "/api/qr";
        const saved = getSavedPin();
        $("pinInput").value = saved;
        $("savePin").onclick = () => {
          setSavedPin($("pinInput").value.trim());
          alert("PIN saved");
        };
        const uppy = new Uppy_default({
          restrictions: { maxNumberOfFiles: null },
          autoProceed: true
        });
        const chunkSize = 32 * 1024 * 1024;
        uppy.use(Tus, {
          endpoint: info.tusEndpoint,
          chunkSize,
          retryDelays: [0, 1e3, 3e3, 5e3, 1e4],
          headers: () => ({ "x-share-pin": $("pinInput").value.trim() }),
          allowedMetaFields: true
        });
        const uploads = /* @__PURE__ */ new Map();
        uppy.on("upload-progress", (file, progress) => {
          const metaEl = uploads.get(file.id);
          if (!metaEl) return;
          const pct = progress.bytesTotal ? progress.bytesUploaded / progress.bytesTotal * 100 : 0;
          metaEl.textContent = `${pct.toFixed(1)}% \xB7 ${formatBytes(progress.bytesUploaded)} / ${formatBytes(progress.bytesTotal)}`;
        });
        uppy.on("upload-success", (file) => {
          const metaEl = uploads.get(file.id);
          if (metaEl) metaEl.textContent = "Uploaded";
        });
        uppy.on("upload-error", (file, err) => {
          const metaEl = uploads.get(file.id);
          if (metaEl) metaEl.textContent = `Error: ${String(err)}`;
        });
        $("pickFiles").onclick = async () => {
          const input = document.createElement("input");
          input.type = "file";
          input.multiple = true;
          input.onchange = async () => {
            const files = Array.from(input.files || []);
            for (const f of files) {
              const uppyId = uppy.addFile({
                name: f.name,
                type: f.type,
                data: f,
                meta: {
                  filename: f.name,
                  filetype: f.type
                }
              });
              const metaEl = renderUploadRow(f.name, "Queued\u2026");
              uploads.set(uppyId, metaEl);
            }
          };
          input.click();
        };
        $("pickFolder").onclick = async () => {
          const pin = $("pinInput").value.trim();
          if (!pin) return alert("Masukkan PIN dulu");
          if (!window.desktopApi?.uploadFolderZip) return alert("Fitur folder hanya tersedia di desktop app");
          try {
            const r = await window.desktopApi.uploadFolderZip();
            if (!r) return;
            alert(`Folder di-zip dan diupload: ${r.zipName}`);
          } catch (e) {
            alert(`Gagal upload folder: ${String(e)}`);
          }
        };
        $("refresh").onclick = async () => {
          const pin = $("pinInput").value.trim();
          if (!pin) return alert("Masukkan PIN dulu");
          try {
            const { files } = await fetchFiles(pin);
            renderFiles(files, pin);
          } catch (e) {
            alert(`Gagal refresh: ${String(e)}`);
          }
        };
        setStatus("Ready");
      }
      main().catch((err) => {
        console.error(err);
        setStatus(`Error: ${String(err)}`);
      });
    }
  });
  require_app();
})();
/*! Bundled license information:

@uppy/utils/lib/Translator.js:
  (**
   * Takes a string with placeholder variables like `%{smart_count} file selected`
   * and replaces it with values from options `{smart_count: 5}`
   *
   * @license https://github.com/airbnb/polyglot.js/blob/master/LICENSE
   * taken from https://github.com/airbnb/polyglot.js/blob/master/lib/polyglot.js#L299
   *
   * @param phrase that needs interpolation, with placeholders
   * @param options with values that will be used to replace placeholders
   *)

tus-js-client/lib.esm/upload.js:
tus-js-client/lib.esm/browser/fileReader.js:
  (*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE *)
*/
//# sourceMappingURL=bundle.js.map
