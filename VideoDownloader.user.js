// ==UserScript==
// @name         VideoDownloader
// @namespace    https://github.com/Kowalski-coder/VideoDownloader
// @version      1.2.5
// @description  Detects video players on any website, adds an auto-fading download button in the top-left corner, and downloads the playing video in MP4 with original quality and audio.
// @author       Kowalski-coder
// @homepageURL  https://github.com/Kowalski-coder/VideoDownloader
// @supportURL   https://github.com/Kowalski-coder/VideoDownloader/issues
// @updateURL    https://raw.githubusercontent.com/Kowalski-coder/VideoDownloader/main/VideoDownloader.user.js
// @downloadURL  https://raw.githubusercontent.com/Kowalski-coder/VideoDownloader/main/VideoDownloader.user.js
// @match        *://*/*
// @run-at       document-start
// @require      https://cdn.jsdelivr.net/npm/mux.js@7.0.3/dist/mux.min.js
// @grant        unsafeWindow
// @grant        GM_download
// @grant        GM_xmlhttpRequest
// @grant        GM_setClipboard
// @grant        GM_setValue
// @grant        GM_getValue
// @connect      *
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHNoYXBlLXJlbmRlcmluZz0iZ2VvbWV0cmljUHJlY2lzaW9uIiB0ZXh0LXJlbmRlcmluZz0iZ2VvbWV0cmljUHJlY2lzaW9uIiBpbWFnZS1yZW5kZXJpbmc9Im9wdGltaXplUXVhbGl0eSIgZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIHZpZXdCb3g9IjAgMCA1MTIgNDY4LjU1MyI+PHBhdGggZmlsbC1ydWxlPSJub256ZXJvIiBkPSJNOTcuNjMyIDBoMzE2LjczNmMyNi44NjEgMCA1MS4yNzIgMTAuOTg5IDY4Ljk1MyAyOC42NzNDNTAxLjAxNyA0Ni4zNjMgNTEyIDcwLjc4NyA1MTIgOTcuNjMydjI3My4yOTNjMCAyNi44NDEtMTAuOTk1IDUxLjI1NS0yOC42ODIgNjguOTQ1LTE3LjY5MSAxNy42OTEtNDIuMTEyIDI4LjY4My02OC45NSAyOC42ODNIOTcuNjMyYy0yNi44NDUgMC01MS4yNjktMTAuOTg2LTY4Ljk1OS0yOC42NzZDMTAuOTg5IDQyMi4xOTMgMCAzOTcuNzg1IDAgMzcwLjkyNVY5Ny42MzJjMC0yNi44NjcgMTAuOTgzLTUxLjI4MSAyOC42NjctNjguOTY1QzQ2LjM1MSAxMC45ODMgNzAuNzY1IDAgOTcuNjMyIDB6bTE0MC41MDkgMzE0LjU5OWwtMy4zMzMtMTA1LjU4IDM2LjQwOC0xLjE1MSAzLjI3NiAxMDMuOTk5IDQyLjE4OC00My40OTggMjYuMTEyIDI1LjQwNC04Ny44MTkgOTAuNTc3LTg1Ljc2NS04OC41MzIgMjYuMTI1LTI1LjQwNCA0Mi44MDggNDQuMTg4di0uMDAzek0yOC42MTkgMTIyLjk2Mkg4OC4zN2wzNi4yMTQtOTIuMTk5Yy4yODYtLjcyNi42Mi0xLjQ0MS45OTktMi4xNDRIOTcuNjMyYy0xOC45NjMgMC0zNi4yMTggNy43Ny00OC43MzEgMjAuMjgyLTEyLjUxMiAxMi41MTMtMjAuMjgyIDI5Ljc2OC0yMC4yODIgNDguNzMxdjI1LjMzem0xMjIuMDg0LTk0LjM0M2wtMzcuMDU3IDk0LjM0M2gxMDguNjlsMzYuMTI5LTkxLjk4M2MuMzE1LS43OTguNjg3LTEuNTg3IDEuMTE2LTIuMzZIMTUwLjcwM3ptMTMzLjc0NCAwbC0zNy4wNTQgOTQuMzQzaDEwNS43OTNsMzYuMjE1LTkyLjE5OWMuMjg2LS43MjYuNjItMS40NDEuOTk4LTIuMTQ0SDI4NC40NDd6bTEzMS4wNjcuMDA5bC0zNy4wNTEgOTQuMzM0aDEwNC45MTh2LTI1LjMzYzAtMTguOTQ3LTcuNzc2LTM2LjIwNS0yMC4yOTUtNDguNzI0LTEyLjI1OC0xMi4yNjEtMjkuMDY4LTE5Ljk3NC00Ny41NzItMjAuMjh6bTY3Ljg2NyAxMjIuOTQ3SDI4LjYxOXYyMTkuMzVjMCAxOC45NTYgNy43NzYgMzYuMjA0IDIwLjI4OSA0OC43MTcgMTIuNTE5IDEyLjUxOCAyOS43NzcgMjAuMjkyIDQ4LjcyNCAyMC4yOTJoMzE2LjczNmMxOC45NDEgMCAzNi4xOTYtNy43OCA0OC43MTUtMjAuMjk5IDEyLjUxOC0xMi41MTggMjAuMjk4LTI5Ljc3MyAyMC4yOTgtNDguNzF2LTIxOS4zNXoiLz48L3N2Zz4=
// ==/UserScript==

(function () {
  'use strict';

  const pageWin = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  if (pageWin.__vdUserscriptInstalled) return;
  pageWin.__vdUserscriptInstalled = true;

  // ---------------------------------------------------------------------------
  // Constants & Media State Store
  // ---------------------------------------------------------------------------
  const FADE_DELAY_MS = 3500;
  const MIN_VIDEO_WIDTH = 120;
  const MIN_VIDEO_HEIGHT = 80;
  const DIRECT_VIDEO_EXTS = new Set(['mp4', 'webm', 'mov', 'm4v', 'mkv', 'ogv', 'flv', '3gp']);
  const MAX_MSE_BYTES = 350 * 1024 * 1024; // 350 MB safety cap for raw MSE fallback

  const state = {
    // url -> { url, ext, mimeType, size, timestamp }
    directVideos: new Map(),
    // url -> { url, variants: [{ url, bandwidth, width, height, audioGroupId }], audioGroups: Map, timestamp }
    hlsMasters: new Map(),
    // url -> { url, baseUrl, segments: [], mapUrl, keyInfo, targetDuration, isLive, lastFetchedAt, lastSegmentAt, masterUrl, width, height, bandwidth }
    hlsMedias: new Map(),
    // segmentUrl -> mediaPlaylistUrl
    hlsSegmentToMedia: new Map(),
    // url -> { url, representations: [{ id, mimeType, width, height, bandwidth, baseUrl, segmentTemplate }], timestamp }
    dashManifests: new Map(),
    // blobUrl -> { mimeType, chunks: Uint8Array[], totalBytes: number, overflowed: boolean }
    mseBlobs: new Map(),
    // MediaSource -> { buffers: [{ mimeType, chunks, totalBytes, overflowed }] }
    mseSources: new WeakMap(),
  };

  // ---------------------------------------------------------------------------
  // URL & Playlist Helpers
  // ---------------------------------------------------------------------------
  function resolveUrl(rel, base) {
    try {
      return new URL(rel, base || location.href).href;
    } catch {
      return rel;
    }
  }

  function getExt(url) {
    try {
      const pathname = new URL(url, location.href).pathname;
      const dot = pathname.lastIndexOf('.');
      const slash = pathname.lastIndexOf('/');
      if (dot > slash && dot < pathname.length - 1) {
        return pathname.slice(dot + 1).toLowerCase();
      }
    } catch {}
    return '';
  }

  function sanitizeFilename(name, ext = 'mp4') {
    const clean = (name || 'video')
      .replace(/[\\/:*?"<>|\x00-\x1f]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 80) || 'video';
    return clean.toLowerCase().endsWith(`.${ext}`) ? clean : `${clean}.${ext}`;
  }

  function parseAttributes(attrStr) {
    const attrs = {};
    const re = /([A-Z0-9-]+)=("([^"]*)"|([^,]*))/g;
    let m;
    while ((m = re.exec(attrStr)) !== null) {
      attrs[m[1]] = m[3] !== undefined ? m[3] : m[4];
    }
    return attrs;
  }

  // ---------------------------------------------------------------------------
  // HLS & DASH Parsers
  // ---------------------------------------------------------------------------
  function parseHlsMaster(text, masterUrl) {
    const lines = text.split(/\r?\n/);
    const variants = [];
    const audioGroups = new Map();

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      if (line.startsWith('#EXT-X-MEDIA:')) {
        const attrs = parseAttributes(line.slice('#EXT-X-MEDIA:'.length));
        if (attrs.TYPE === 'AUDIO' && attrs['GROUP-ID'] && attrs.URI) {
          const groupId = attrs['GROUP-ID'];
          if (!audioGroups.has(groupId)) audioGroups.set(groupId, []);
          audioGroups.get(groupId).push({
            url: resolveUrl(attrs.URI, masterUrl),
            default: attrs.DEFAULT === 'YES',
            lang: attrs.LANGUAGE || '',
          });
        }
      } else if (line.startsWith('#EXT-X-STREAM-INF:')) {
        const attrs = parseAttributes(line.slice('#EXT-X-STREAM-INF:'.length));
        let uri = '';
        for (let j = i + 1; j < lines.length; j++) {
          const next = lines[j].trim();
          if (next && !next.startsWith('#')) {
            uri = next;
            i = j;
            break;
          }
        }
        if (uri) {
          let width = 0;
          let height = 0;
          if (attrs.RESOLUTION) {
            const parts = attrs.RESOLUTION.split('x');
            width = parseInt(parts[0], 10) || 0;
            height = parseInt(parts[1], 10) || 0;
          }
          const resolved = resolveUrl(uri, masterUrl);
          variants.push({
            url: resolved,
            bandwidth: parseInt(attrs.BANDWIDTH || attrs['AVERAGE-BANDWIDTH'] || '0', 10) || 0,
            width,
            height,
            audioGroupId: attrs.AUDIO || '',
          });

          // Pre-link if media playlist already exists or will be fetched
          const existing = state.hlsMedias.get(resolved);
          if (existing) {
            existing.masterUrl = masterUrl;
            existing.width = width;
            existing.height = height;
            existing.bandwidth = parseInt(attrs.BANDWIDTH || '0', 10) || 0;
          }
        }
      }
    }

    if (variants.length > 0) {
      state.hlsMasters.set(masterUrl, {
        url: masterUrl,
        variants,
        audioGroups,
        timestamp: Date.now(),
      });
    }
  }

  function parseHlsMedia(text, mediaUrl) {
    const lines = text.split(/\r?\n/);
    const segments = [];
    let mapUrl = null;
    let currentKey = null;
    let targetDuration = 0;
    let totalDuration = 0;
    let isLive = true;
    let mediaSequence = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      if (line.startsWith('#EXT-X-TARGETDURATION:')) {
        targetDuration = parseFloat(line.split(':')[1]) || 0;
      } else if (line.startsWith('#EXTINF:')) {
        const dur = parseFloat(line.slice('#EXTINF:'.length).split(',')[0]);
        if (Number.isFinite(dur) && dur > 0) totalDuration += dur;
      } else if (line.startsWith('#EXT-X-MEDIA-SEQUENCE:')) {
        mediaSequence = parseInt(line.split(':')[1], 10) || 0;
      } else if (line.startsWith('#EXT-X-ENDLIST')) {
        isLive = false;
      } else if (line.startsWith('#EXT-X-MAP:')) {
        const attrs = parseAttributes(line.slice('#EXT-X-MAP:'.length));
        if (attrs.URI) {
          mapUrl = resolveUrl(attrs.URI, mediaUrl);
        }
      } else if (line.startsWith('#EXT-X-KEY:')) {
        const attrs = parseAttributes(line.slice('#EXT-X-KEY:'.length));
        if (attrs.METHOD === 'NONE') {
          currentKey = null;
        } else if (attrs.METHOD === 'AES-128' && attrs.URI) {
          currentKey = {
            method: 'AES-128',
            uri: resolveUrl(attrs.URI, mediaUrl),
            iv: attrs.IV || null,
          };
        }
      } else if (!line.startsWith('#')) {
        const segUrl = resolveUrl(line, mediaUrl);
        segments.push({
          url: segUrl,
          seq: mediaSequence + segments.length,
          key: currentKey,
        });
        state.hlsSegmentToMedia.set(segUrl, mediaUrl);
      }
    }

    if (segments.length === 0) return null;

    // Inherit resolution/bandwidth if a known master playlist references this mediaUrl
    let masterUrl = null;
    let width = 0;
    let height = 0;
    let bandwidth = 0;
    for (const master of state.hlsMasters.values()) {
      const v = master.variants.find((item) => item.url === mediaUrl);
      if (v) {
        masterUrl = master.url;
        width = v.width;
        height = v.height;
        bandwidth = v.bandwidth;
        break;
      }
    }

    const prev = state.hlsMedias.get(mediaUrl);
    const entry = {
      url: mediaUrl,
      segments,
      mapUrl,
      targetDuration,
      totalDuration,
      isLive,
      lastFetchedAt: Date.now(),
      lastSegmentAt: prev ? prev.lastSegmentAt : 0,
      masterUrl: masterUrl || (prev && prev.masterUrl) || null,
      width: width || (prev && prev.width) || 0,
      height: height || (prev && prev.height) || 0,
      bandwidth: bandwidth || (prev && prev.bandwidth) || 0,
    };
    state.hlsMedias.set(mediaUrl, entry);
    return entry;
  }

  function parseDashManifest(text, mpdUrl) {
    try {
      const doc = new DOMParser().parseFromString(text, 'application/xml');
      const mpd = doc.querySelector('MPD');
      if (!mpd) return;

      const representations = [];
      const adaptationSets = doc.querySelectorAll('AdaptationSet');
      for (const as of adaptationSets) {
        const asMime = as.getAttribute('mimeType') || as.getAttribute('contentType') || '';
        const reps = as.querySelectorAll('Representation');
        for (const rep of reps) {
          const mime = rep.getAttribute('mimeType') || asMime;
          if (mime && !mime.includes('video')) continue;

          const width = parseInt(rep.getAttribute('width') || as.getAttribute('width') || '0', 10) || 0;
          const height = parseInt(rep.getAttribute('height') || as.getAttribute('height') || '0', 10) || 0;
          const bandwidth = parseInt(rep.getAttribute('bandwidth') || '0', 10) || 0;
          const baseEl = rep.querySelector('BaseURL') || as.querySelector('BaseURL');
          const baseUrl = baseEl ? resolveUrl(baseEl.textContent.trim(), mpdUrl) : null;

          if (baseUrl) {
            representations.push({
              id: rep.getAttribute('id') || '',
              mimeType: mime || 'video/mp4',
              width,
              height,
              bandwidth,
              baseUrl,
            });
          }
        }
      }

      if (representations.length > 0) {
        state.dashManifests.set(mpdUrl, {
          url: mpdUrl,
          representations,
          timestamp: Date.now(),
        });
      }
    } catch {}
  }

  // ---------------------------------------------------------------------------
  // Network Classification & Hooks (@run-at document-start)
  // ---------------------------------------------------------------------------
  function classifyNetworkResponse(url, contentType, contentLength, bodyText) {
    if (!url || !url.startsWith('http')) return;
    const ext = getExt(url);
    const ct = (contentType || '').toLowerCase();

    // Update lastSegmentAt if this URL is a known HLS segment
    const parentMedia = state.hlsSegmentToMedia.get(url);
    if (parentMedia) {
      const media = state.hlsMedias.get(parentMedia);
      if (media) media.lastSegmentAt = Date.now();
      return;
    }

    // HLS playlist
    if (
      ext === 'm3u8' ||
      ct.includes('mpegurl') ||
      (bodyText && bodyText.trimStart().startsWith('#EXTM3U'))
    ) {
      if (bodyText) {
        if (bodyText.includes('#EXT-X-STREAM-INF')) {
          parseHlsMaster(bodyText, url);
        } else if (bodyText.includes('#EXTINF')) {
          parseHlsMedia(bodyText, url);
        }
      }
      return;
    }

    // DASH manifest
    if (ext === 'mpd' || ct.includes('dash+xml') || (bodyText && bodyText.includes('<MPD'))) {
      if (bodyText) parseDashManifest(bodyText, url);
      return;
    }

    // Direct video file (skip small chunks/previews or raw .ts segments)
    const size = parseInt(contentLength || '0', 10) || 0;
    const isVideoMime = ct.startsWith('video/') && !ct.includes('mp2t');
    if (DIRECT_VIDEO_EXTS.has(ext) || isVideoMime) {
      if (size === 0 || size >= 100 * 1024) {
        state.directVideos.set(url, {
          url,
          ext: DIRECT_VIDEO_EXTS.has(ext) ? ext : 'mp4',
          mimeType: ct || 'video/mp4',
          size,
          timestamp: Date.now(),
        });
      }
    }
  }

  function installNetworkHooks() {
    // 1. Hook fetch
    const origFetch = pageWin.fetch;
    if (typeof origFetch === 'function') {
      pageWin.fetch = function (...args) {
        const reqUrl = typeof args[0] === 'string' ? args[0] : (args[0] && args[0].url) || '';
        const resolvedReq = resolveUrl(reqUrl);
        return origFetch.apply(this, args).then((res) => {
          try {
            const finalUrl = res.url || resolvedReq;
            const ct = (res.headers.get('content-type') || '').toLowerCase();
            const cl = res.headers.get('content-length') || '0';
            const ext = getExt(finalUrl);

            if (
              ext === 'm3u8' ||
              ext === 'mpd' ||
              ct.includes('mpegurl') ||
              ct.includes('dash+xml')
            ) {
              res
                .clone()
                .text()
                .then((txt) => classifyNetworkResponse(finalUrl, ct, cl, txt))
                .catch(() => {});
            } else {
              classifyNetworkResponse(finalUrl, ct, cl, null);
            }
          } catch {}
          return res;
        });
      };
    }

    // 2. Hook XMLHttpRequest
    const origOpen = pageWin.XMLHttpRequest.prototype.open;
    const origSend = pageWin.XMLHttpRequest.prototype.send;

    pageWin.XMLHttpRequest.prototype.open = function (method, url, ...rest) {
      this.__vdUrl = typeof url === 'string' ? resolveUrl(url) : '';
      return origOpen.call(this, method, url, ...rest);
    };

    pageWin.XMLHttpRequest.prototype.send = function (...args) {
      this.addEventListener('load', function () {
        try {
          if (this.status < 200 || this.status >= 400) return;
          const finalUrl = this.responseURL || this.__vdUrl || '';
          const ct = (this.getResponseHeader('content-type') || '').toLowerCase();
          const cl = this.getResponseHeader('content-length') || '0';
          const ext = getExt(finalUrl);

          let bodyText = null;
          if (
            (ext === 'm3u8' || ext === 'mpd' || ct.includes('mpegurl') || ct.includes('dash+xml')) &&
            (this.responseType === '' || this.responseType === 'text')
          ) {
            bodyText = this.responseText;
          }
          classifyNetworkResponse(finalUrl, ct, cl, bodyText);
        } catch {}
      });
      return origSend.apply(this, args);
    };

    // 3. Hook MediaSource / SourceBuffer / URL.createObjectURL (MSE fallback)
    if (typeof pageWin.MediaSource === 'function') {
      const origAddSourceBuffer = pageWin.MediaSource.prototype.addSourceBuffer;
      pageWin.MediaSource.prototype.addSourceBuffer = function (mimeType) {
        const sb = origAddSourceBuffer.call(this, mimeType);
        let msEntry = state.mseSources.get(this);
        if (!msEntry) {
          msEntry = { buffers: [] };
          state.mseSources.set(this, msEntry);
        }
        const bufRecord = { mimeType: mimeType || 'video/mp4', chunks: [], totalBytes: 0, overflowed: false };
        msEntry.buffers.push(bufRecord);

        const origAppend = sb.appendBuffer;
        sb.appendBuffer = function (data) {
          try {
            if (!bufRecord.overflowed && data && (data.byteLength || data.length)) {
              const bytes = data instanceof ArrayBuffer ? new Uint8Array(data.slice(0)) : new Uint8Array(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength));
              if (bufRecord.totalBytes + bytes.byteLength <= MAX_MSE_BYTES) {
                bufRecord.chunks.push(bytes);
                bufRecord.totalBytes += bytes.byteLength;
              } else {
                bufRecord.overflowed = true;
              }
            }
          } catch {}
          return origAppend.call(this, data);
        };
        return sb;
      };
    }

    if (pageWin.URL && typeof pageWin.URL.createObjectURL === 'function') {
      const origCreateObjectURL = pageWin.URL.createObjectURL;
      pageWin.URL.createObjectURL = function (obj) {
        const blobUrl = origCreateObjectURL.call(this, obj);
        try {
          if (obj && typeof pageWin.MediaSource === 'function' && obj instanceof pageWin.MediaSource) {
            const msEntry = state.mseSources.get(obj);
            if (msEntry) {
              state.mseBlobs.set(blobUrl, msEntry);
            }
          }
        } catch {}
        return blobUrl;
      };
    }

    // 4. Passive PerformanceObserver fallback for resources (verified later via Content-Type)
    if (typeof PerformanceObserver !== 'undefined') {
      try {
        const po = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            const url = entry.name || '';
            const ext = getExt(url);
            const lower = url.toLowerCase();
            if (ext === 'm3u8' || lower.includes('.m3u8')) {
              if (!state.hlsMasters.has(url) && !state.hlsMedias.has(url)) {
                gmFetchText(url)
                  .then((txt) => classifyNetworkResponse(url, 'application/x-mpegurl', '0', txt))
                  .catch(() => {});
              }
            } else if (ext === 'mpd' || lower.includes('.mpd')) {
              if (!state.dashManifests.has(url)) {
                gmFetchText(url)
                  .then((txt) => classifyNetworkResponse(url, 'application/dash+xml', '0', txt))
                  .catch(() => {});
              }
            } else if (DIRECT_VIDEO_EXTS.has(ext) && (entry.encodedBodySize === 0 || entry.encodedBodySize >= 150 * 1024)) {
              classifyNetworkResponse(url, '', String(entry.encodedBodySize || 0), null);
            }
          }
        });
        po.observe({ entryTypes: ['resource'] });
      } catch {}
    }

    // 5. MAIN-world bridge (bypasses Tampermonkey MV3 isolated-world proxy issues on Android)
    window.addEventListener('message', (e) => {
      const d = e.data;
      if (!d || d.__vdBridge !== true) return;
      classifyNetworkResponse(d.url, d.ct, d.cl, d.body || null);
    });

    try {
      const mainScript = document.createElement('script');
      mainScript.textContent = `(() => {
        if (window.__vdMainHooked) return;
        window.__vdMainHooked = true;
        const post = (url, ct, cl, body) => {
          try { window.postMessage({ __vdBridge: true, url, ct, cl, body }, '*'); } catch {}
        };
        const isManifest = (url, ct) => {
          const u = (url || '').toLowerCase();
          const c = (ct || '').toLowerCase();
          return u.includes('.m3u8') || u.includes('.mpd') || c.includes('mpegurl') || c.includes('dash+xml');
        };
        const origFetch = window.fetch;
        if (typeof origFetch === 'function') {
          window.fetch = function(...args) {
            const reqUrl = typeof args[0] === 'string' ? args[0] : (args[0] && args[0].url) || '';
            return origFetch.apply(this, args).then((res) => {
              try {
                const finalUrl = res.url || reqUrl;
                const ct = res.headers.get('content-type') || '';
                const cl = res.headers.get('content-length') || '0';
                if (isManifest(finalUrl, ct)) {
                  res.clone().text().then((txt) => post(finalUrl, ct, cl, txt)).catch(() => {});
                } else {
                  post(finalUrl, ct, cl, null);
                }
              } catch {}
              return res;
            });
          };
        }
        const origOpen = XMLHttpRequest.prototype.open;
        const origSend = XMLHttpRequest.prototype.send;
        XMLHttpRequest.prototype.open = function(m, url, ...rest) {
          this.__vdMainUrl = typeof url === 'string' ? url : '';
          return origOpen.call(this, m, url, ...rest);
        };
        XMLHttpRequest.prototype.send = function(...args) {
          this.addEventListener('load', function() {
            try {
              if (this.status < 200 || this.status >= 400) return;
              const finalUrl = this.responseURL || this.__vdMainUrl || '';
              const ct = this.getResponseHeader('content-type') || '';
              const cl = this.getResponseHeader('content-length') || '0';
              let body = null;
              if (isManifest(finalUrl, ct)) {
                if (this.responseType === '' || this.responseType === 'text') {
                  body = this.responseText;
                } else if (this.responseType === 'arraybuffer' && this.response) {
                  body = new TextDecoder('utf-8').decode(this.response);
                }
              }
              post(finalUrl, ct, cl, body);
            } catch {}
          });
          return origSend.apply(this, args);
        };
      })();`;
      (document.head || document.documentElement || document).appendChild(mainScript);
      mainScript.remove();
    } catch {}
  }

  installNetworkHooks();

  // ---------------------------------------------------------------------------
  // GM Request & Download Helpers
  // ---------------------------------------------------------------------------
  function parseContentType(rawHeaders) {
    if (!rawHeaders) return '';
    const m = rawHeaders.match(/^content-type:\s*([^\r\n;]+)/im);
    return m ? m[1].trim().toLowerCase() : '';
  }

  function isHtmlContentType(ct) {
    return ct.includes('text/html') || ct.includes('application/xhtml') || ct.includes('text/plain') || ct.includes('application/json');
  }

  function looksLikeHtmlBytes(buf) {
    if (!buf || buf.byteLength < 5) return false;
    const head = new TextDecoder('utf-8', { fatal: false }).decode(buf.slice(0, 256)).trimStart().toLowerCase();
    return head.startsWith('<!doctype') || head.startsWith('<html') || head.startsWith('<head') || head.startsWith('<script');
  }

  function gmProbeUrl(url) {
    return new Promise((resolve) => {
      if (typeof GM_xmlhttpRequest !== 'function') {
        resolve({ ok: true, contentType: '', isHtml: false, isHls: false });
        return;
      }
      GM_xmlhttpRequest({
        method: 'GET',
        url,
        headers: { Referer: location.href, Range: 'bytes=0-2047' },
        responseType: 'arraybuffer',
        onload: (res) => {
          const ct = parseContentType(res.responseHeaders);
          const buf = res.response;
          const htmlByBytes = looksLikeHtmlBytes(buf);
          const isHls = ct.includes('mpegurl') || (buf && new TextDecoder('utf-8', { fatal: false }).decode(buf.slice(0, 64)).trimStart().startsWith('#EXTM3U'));
          resolve({
            ok: res.status >= 200 && res.status < 400,
            status: res.status,
            contentType: ct,
            isHtml: isHtmlContentType(ct) || htmlByBytes,
            isHls,
          });
        },
        onerror: () => resolve({ ok: false, contentType: '', isHtml: false, isHls: false }),
      });
    });
  }

  function gmFetchBuffer(url, headers = {}, onProgress = null) {
    return new Promise((resolve, reject) => {
      if (typeof GM_xmlhttpRequest === 'function') {
        GM_xmlhttpRequest({
          method: 'GET',
          url,
          headers: { Referer: location.href, ...headers },
          responseType: 'arraybuffer',
          onprogress: (e) => {
            if (onProgress && e.lengthComputable && e.total > 0) {
              onProgress(Math.round((e.loaded / e.total) * 100));
            }
          },
          onload: (res) => {
            const ct = parseContentType(res.responseHeaders);
            if (res.status >= 200 && res.status < 400 && res.response) {
              if (isHtmlContentType(ct) || looksLikeHtmlBytes(res.response)) {
                reject(new Error(`Server returned HTML (${ct || 'html'}) instead of video`));
                return;
              }
              resolve(res.response);
            } else {
              reject(new Error(`HTTP ${res.status}`));
            }
          },
          onerror: () => reject(new Error('Network error')),
        });
      } else {
        fetch(url, { credentials: 'include' })
          .then(async (r) => {
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            const ct = (r.headers.get('content-type') || '').toLowerCase();
            const buf = await r.arrayBuffer();
            if (isHtmlContentType(ct) || looksLikeHtmlBytes(buf)) {
              throw new Error('Server returned HTML instead of video');
            }
            return buf;
          })
          .then(resolve, reject);
      }
    });
  }

  function gmFetchText(url) {
    return new Promise((resolve, reject) => {
      if (typeof GM_xmlhttpRequest === 'function') {
        GM_xmlhttpRequest({
          method: 'GET',
          url,
          headers: { Referer: location.href },
          responseType: 'text',
          onload: (res) => {
            if (res.status >= 200 && res.status < 400) {
              resolve(res.responseText);
            } else {
              reject(new Error(`HTTP ${res.status}`));
            }
          },
          onerror: () => reject(new Error('Network error')),
        });
      } else {
        fetch(url, { credentials: 'include' })
          .then((r) => (r.ok ? r.text() : Promise.reject(new Error(`HTTP ${r.status}`))))
          .then(resolve, reject);
      }
    });
  }

  function triggerBlobDownload(blob, filename) {
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    a.style.display = 'none';
    (document.body || document.documentElement).appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(blobUrl);
    }, 60000);
  }

  async function downloadDirectUrl(url, filename, onProgress) {
    const probe = await gmProbeUrl(url);
    if (probe.isHtml) {
      throw new Error('URL returned HTML instead of video');
    }
    if (probe.isHls) {
      const fullText = await gmFetchText(url);
      if (fullText.includes('#EXT-X-STREAM-INF')) {
        parseHlsMaster(fullText, url);
        const pick = pickBestHlsMedia(activeVideo || { videoWidth: 0, videoHeight: 0 });
        if (pick && pick.type === 'variant') {
          const mediaText = await gmFetchText(pick.url);
          const mediaEntry = parseHlsMedia(mediaText, pick.url);
          if (mediaEntry) {
            await downloadHlsMedia(mediaEntry, filename.replace(/\.[^.]+$/, ''), onProgress);
            return;
          }
        }
      } else {
        const mediaEntry = parseHlsMedia(fullText, url);
        if (mediaEntry) {
          await downloadHlsMedia(mediaEntry, filename.replace(/\.[^.]+$/, ''), onProgress);
          return;
        }
      }
    }

    onProgress(5);
    const buf = await gmFetchBuffer(url, {}, (pct) => onProgress(Math.min(98, pct)));
    onProgress(100);
    const ext = getExt(url);
    const mime = probe.contentType && probe.contentType.startsWith('video/')
      ? probe.contentType
      : (ext === 'webm' ? 'video/webm' : 'video/mp4');
    triggerBlobDownload(new Blob([buf], { type: mime }), filename);
  }

  // ---------------------------------------------------------------------------
  // HLS & DASH Downloader (Same Quality as Playing)
  // ---------------------------------------------------------------------------
  function hexToBytes(hex) {
    const clean = hex.replace(/^0x/i, '').padStart(32, '0');
    const out = new Uint8Array(16);
    for (let i = 0; i < 16; i++) {
      out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
    }
    return out;
  }

  async function decryptAes128(buffer, keyBytes, seq, ivHex) {
    const iv = ivHex ? hexToBytes(ivHex) : (() => {
      const arr = new Uint8Array(16);
      new DataView(arr.buffer).setUint32(12, seq >>> 0, false);
      return arr;
    })();
    const cryptoKey = await crypto.subtle.importKey('raw', keyBytes, { name: 'AES-CBC' }, false, ['decrypt']);
    return crypto.subtle.decrypt({ name: 'AES-CBC', iv }, cryptoKey, buffer);
  }

  function readBoxType(u8, pos) {
    return String.fromCharCode(u8[pos], u8[pos + 1], u8[pos + 2], u8[pos + 3]);
  }

  function patchMp4InitDuration(mp4Parts, fallbackDurationSec = 0) {
    if (!mp4Parts || mp4Parts.length === 0) return;

    // 1. Collect per-track sample durations from moof -> traf -> (tfhd, trun)
    const trackDurations = new Map(); // trackId -> total ticks
    const defaultDurs = new Map();    // trackId -> default_sample_duration from trex/tfhd

    const readBoxes = (u8, start, end, onBox) => {
      const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
      let pos = start;
      while (pos + 8 <= end) {
        let size = dv.getUint32(pos);
        const type = readBoxType(u8, pos + 4);
        let headerSize = 8;
        if (size === 1 && pos + 16 <= end) {
          size = Number(dv.getBigUint64(pos + 8));
          headerSize = 16;
        } else if (size === 0) {
          size = end - pos;
        }
        if (size < headerSize || pos + size > end) break;
        onBox(type, pos, pos + headerSize, pos + size, dv);
        pos += size;
      }
    };

    // Read default sample durations from mvex -> trex in init segment
    const initSeg = mp4Parts[0];
    readBoxes(initSeg, 0, initSeg.byteLength, (type, _p, hs, end) => {
      if (type !== 'moov') return;
      readBoxes(initSeg, hs, end, (t2, _p2, hs2, end2) => {
        if (t2 !== 'mvex') return;
        readBoxes(initSeg, hs2, end2, (t3, _p3, hs3, _end3, dv3) => {
          if (t3 === 'trex') {
            const trackId = dv3.getUint32(hs3 + 4);
            const defDur = dv3.getUint32(hs3 + 12);
            if (defDur > 0) defaultDurs.set(trackId, defDur);
          }
        });
      });
    });

    // Sum durations across all moof fragments
    for (let i = 1; i < mp4Parts.length; i++) {
      const part = mp4Parts[i];
      readBoxes(part, 0, part.byteLength, (type, _p, hs, end) => {
        if (type !== 'moof') return;
        readBoxes(part, hs, end, (t2, _p2, hs2, end2) => {
          if (t2 !== 'traf') return;
          let trackId = 0;
          let tfhdDefDur = 0;
          let trafTicks = 0;
          readBoxes(part, hs2, end2, (t3, _p3, hs3, end3, dv3) => {
            if (t3 === 'tfhd') {
              const flags = (dv3.getUint8(hs3 + 1) << 16) | (dv3.getUint8(hs3 + 2) << 8) | dv3.getUint8(hs3 + 3);
              trackId = dv3.getUint32(hs3 + 4);
              let off = hs3 + 8;
              if (flags & 0x000001) off += 8; // base-data-offset
              if (flags & 0x000002) off += 4; // sample-description-index
              if ((flags & 0x000008) && off + 4 <= end3) {
                tfhdDefDur = dv3.getUint32(off);
              }
            } else if (t3 === 'trun') {
              const flags = (dv3.getUint8(hs3 + 1) << 16) | (dv3.getUint8(hs3 + 2) << 8) | dv3.getUint8(hs3 + 3);
              const sampleCount = dv3.getUint32(hs3 + 4);
              let off = hs3 + 8;
              if (flags & 0x000001) off += 4; // data-offset
              if (flags & 0x000004) off += 4; // first-sample-flags
              const hasDur = Boolean(flags & 0x000100);
              const hasSize = Boolean(flags & 0x000200);
              const hasFlags = Boolean(flags & 0x000400);
              const hasCto = Boolean(flags & 0x000800);
              const defDur = tfhdDefDur || defaultDurs.get(trackId) || 0;
              for (let s = 0; s < sampleCount; s++) {
                if (hasDur && off + 4 <= end3) {
                  trafTicks += dv3.getUint32(off);
                  off += 4;
                } else {
                  trafTicks += defDur;
                }
                if (hasSize) off += 4;
                if (hasFlags) off += 4;
                if (hasCto) off += 4;
              }
            }
          });
          if (trackId && trafTicks > 0) {
            trackDurations.set(trackId, (trackDurations.get(trackId) || 0) + trafTicks);
          }
        });
      });
    }

    // 2. Patch mvhd, tkhd, mdhd, and mehd inside initSegment (moov)
    const writeDur = (dv, pos, ver, val) => {
      const safe = Math.max(0, Math.round(val));
      if (ver === 0) {
        dv.setUint32(pos, Math.min(0xFFFFFFFE, safe));
      } else {
        dv.setBigUint64(pos, BigInt(safe));
      }
    };

    let mvhdTimescale = 90000;
    let maxDurationSec = fallbackDurationSec > 0 ? fallbackDurationSec : 0;
    const trackMeta = new Map(); // trackId -> { mdhdTimescale, durTicks }

    // First pass: gather timescales and compute exact duration in seconds
    readBoxes(initSeg, 0, initSeg.byteLength, (type, _p, hs, end) => {
      if (type !== 'moov') return;
      readBoxes(initSeg, hs, end, (t2, _p2, hs2, end2, dv2) => {
        if (t2 === 'mvhd') {
          const ver = dv2.getUint8(hs2);
          mvhdTimescale = dv2.getUint32(ver === 0 ? hs2 + 12 : hs2 + 20) || 90000;
        } else if (t2 === 'trak') {
          let tid = 0;
          let mdhdTs = 0;
          readBoxes(initSeg, hs2, end2, (t3, _p3, hs3, end3, dv3) => {
            if (t3 === 'tkhd') {
              const ver = dv3.getUint8(hs3);
              tid = dv3.getUint32(ver === 0 ? hs3 + 12 : hs3 + 20);
            } else if (t3 === 'mdia') {
              readBoxes(initSeg, hs3, end3, (t4, _p4, hs4, _end4, dv4) => {
                if (t4 === 'mdhd') {
                  const ver = dv4.getUint8(hs4);
                  mdhdTs = dv4.getUint32(ver === 0 ? hs4 + 12 : hs4 + 20);
                }
              });
            }
          });
          if (tid && mdhdTs > 0) {
            const ticks = trackDurations.get(tid) || 0;
            trackMeta.set(tid, { mdhdTs, ticks });
            if (ticks > 0) {
              const sec = ticks / mdhdTs;
              if (sec > maxDurationSec) maxDurationSec = sec;
            }
          }
        }
      });
    });

    if (maxDurationSec <= 0) return;

    // Second pass: write accurate durations (replacing mux.js's 0xFFFFFFFF placeholder)
    readBoxes(initSeg, 0, initSeg.byteLength, (type, _p, hs, end) => {
      if (type !== 'moov') return;
      readBoxes(initSeg, hs, end, (t2, _p2, hs2, end2, dv2) => {
        if (t2 === 'mvhd') {
          const ver = dv2.getUint8(hs2);
          writeDur(dv2, ver === 0 ? hs2 + 16 : hs2 + 24, ver, maxDurationSec * mvhdTimescale);
        } else if (t2 === 'mvex') {
          readBoxes(initSeg, hs2, end2, (t3, _p3, hs3, _end3, dv3) => {
            if (t3 === 'mehd') {
              const ver = dv3.getUint8(hs3);
              writeDur(dv3, hs3 + 4, ver, maxDurationSec * mvhdTimescale);
            }
          });
        } else if (t2 === 'trak') {
          let tid = 0;
          readBoxes(initSeg, hs2, end2, (t3, _p3, hs3, end3, dv3) => {
            if (t3 === 'tkhd') {
              const ver = dv3.getUint8(hs3);
              tid = dv3.getUint32(ver === 0 ? hs3 + 12 : hs3 + 20);
              const meta = trackMeta.get(tid);
              const sec = meta && meta.ticks > 0 ? meta.ticks / meta.mdhdTs : maxDurationSec;
              writeDur(dv3, ver === 0 ? hs3 + 20 : hs3 + 28, ver, sec * mvhdTimescale);
            } else if (t3 === 'mdia') {
              readBoxes(initSeg, hs3, end3, (t4, _p4, hs4, _end4, dv4) => {
                if (t4 === 'mdhd') {
                  const ver = dv4.getUint8(hs4);
                  const ts = dv4.getUint32(ver === 0 ? hs4 + 12 : hs4 + 20);
                  const meta = trackMeta.get(tid);
                  const ticks = meta && meta.ticks > 0 ? meta.ticks : maxDurationSec * ts;
                  writeDur(dv4, ver === 0 ? hs4 + 16 : hs4 + 24, ver, ticks);
                }
              });
            }
          });
        }
      });
    });
  }

  function buildMfraBox(mp4Parts) {
    if (!mp4Parts || mp4Parts.length < 2) return null;

    const readBoxes = (u8, start, end, onBox) => {
      const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
      let pos = start;
      while (pos + 8 <= end) {
        let size = dv.getUint32(pos);
        const type = readBoxType(u8, pos + 4);
        let headerSize = 8;
        if (size === 1 && pos + 16 <= end) {
          size = Number(dv.getBigUint64(pos + 8));
          headerSize = 16;
        } else if (size === 0) {
          size = end - pos;
        }
        if (size < headerSize || pos + size > end) break;
        onBox(type, pos, pos + headerSize, pos + size, dv);
        pos += size;
      }
    };

    // Find video track_ID from init segment (handler_type === 'vide')
    const initSeg = mp4Parts[0];
    let videoTrackId = 0;
    readBoxes(initSeg, 0, initSeg.byteLength, (type, _p, hs, end) => {
      if (type !== 'moov') return;
      readBoxes(initSeg, hs, end, (t2, _p2, hs2, end2) => {
        if (t2 !== 'trak') return;
        let tid = 0;
        let isVideo = false;
        readBoxes(initSeg, hs2, end2, (t3, _p3, hs3, end3, dv3) => {
          if (t3 === 'tkhd') {
            const ver = dv3.getUint8(hs3);
            tid = dv3.getUint32(ver === 0 ? hs3 + 12 : hs3 + 20);
          } else if (t3 === 'mdia') {
            readBoxes(initSeg, hs3, end3, (t4, _p4, hs4, end4) => {
              if (t4 === 'hdlr' && hs4 + 12 <= end4) {
                if (readBoxType(initSeg, hs4 + 8) === 'vide') isVideo = true;
              }
            });
          }
        });
        if (isVideo && tid) videoTrackId = tid;
      });
    });

    if (!videoTrackId) return null;

    // Collect every video moof offset & tfdt decode time
    const entries = [];
    let fileOffset = initSeg.byteLength;
    for (let i = 1; i < mp4Parts.length; i++) {
      const part = mp4Parts[i];
      readBoxes(part, 0, part.byteLength, (type, boxPos, hs, end) => {
        if (type !== 'moof') return;
        let trafNum = 0;
        readBoxes(part, hs, end, (t2, _p2, hs2, end2) => {
          if (t2 !== 'traf') return;
          trafNum++;
          let tid = 0;
          let tfdtTime = 0n;
          let hasTfdt = false;
          readBoxes(part, hs2, end2, (t3, _p3, hs3, end3, dv3) => {
            if (t3 === 'tfhd' && hs3 + 8 <= end3) {
              tid = dv3.getUint32(hs3 + 4);
            } else if (t3 === 'tfdt' && hs3 + 8 <= end3) {
              const ver = dv3.getUint8(hs3);
              tfdtTime = ver === 0 ? BigInt(dv3.getUint32(hs3 + 4)) : dv3.getBigUint64(hs3 + 4);
              hasTfdt = true;
            }
          });
          if (tid === videoTrackId && hasTfdt) {
            entries.push({ time: tfdtTime, moofOffset: BigInt(fileOffset + boxPos), trafNum });
          }
        });
      });
      fileOffset += part.byteLength;
    }

    if (entries.length === 0) return null;

    // Build tfra (v1: 64-bit time & moof_offset, 1-byte traf/trun/sample numbers)
    const entrySize = 8 + 8 + 1 + 1 + 1; // 19 bytes
    const tfraSize = 24 + entries.length * entrySize;
    const mfroSize = 16;
    const mfraSize = 8 + tfraSize + mfroSize;

    const out = new Uint8Array(mfraSize);
    const dv = new DataView(out.buffer);
    const writeType = (pos, str) => {
      for (let i = 0; i < 4; i++) out[pos + i] = str.charCodeAt(i);
    };

    // mfra header
    dv.setUint32(0, mfraSize);
    writeType(4, 'mfra');

    // tfra header
    let p = 8;
    dv.setUint32(p, tfraSize);
    writeType(p + 4, 'tfra');
    dv.setUint8(p + 8, 1); // version 1
    dv.setUint32(p + 12, videoTrackId);
    dv.setUint32(p + 16, 0); // length_size_of_traf/trun/sample = 0 (1 byte each)
    dv.setUint32(p + 20, entries.length);
    p += 24;

    for (const e of entries) {
      dv.setBigUint64(p, e.time);
      dv.setBigUint64(p + 8, e.moofOffset);
      dv.setUint8(p + 16, e.trafNum);
      dv.setUint8(p + 17, 1); // trun_number
      dv.setUint8(p + 18, 1); // sample_number
      p += entrySize;
    }

    // mfro box
    dv.setUint32(p, mfroSize);
    writeType(p + 4, 'mfro');
    dv.setUint32(p + 8, 0); // version + flags
    dv.setUint32(p + 12, mfraSize);

    return out;
  }

  function remuxTsToMp4(tsBuffers, fallbackDurationSec = 0) {
    if (typeof muxjs === 'undefined' || !muxjs.mp4 || !muxjs.mp4.Transmuxer) {
      return null;
    }
    try {
      const transmuxer = new muxjs.mp4.Transmuxer({ keepOriginalTimestamps: false });
      const mp4Parts = [];
      let hasInit = false;

      transmuxer.on('data', (segment) => {
        if (!hasInit && segment.initSegment && segment.initSegment.byteLength) {
          mp4Parts.push(new Uint8Array(segment.initSegment));
          hasInit = true;
        }
        if (segment.data && segment.data.byteLength) {
          mp4Parts.push(new Uint8Array(segment.data));
        }
      });

      // Flush after every TS segment so each segment becomes its own seekable moof+mdat fragment
      for (const buf of tsBuffers) {
        if (buf && buf.byteLength) {
          transmuxer.push(new Uint8Array(buf));
          transmuxer.flush();
        }
      }

      if (hasInit && mp4Parts.length > 0) {
        try {
          patchMp4InitDuration(mp4Parts, fallbackDurationSec);
        } catch (patchErr) {
          console.warn('[VideoDownloader] Duration patch warning:', patchErr);
        }
        try {
          const mfra = buildMfraBox(mp4Parts);
          if (mfra) mp4Parts.push(mfra);
        } catch (mfraErr) {
          console.warn('[VideoDownloader] Seek index warning:', mfraErr);
        }
        return mp4Parts;
      }
    } catch (err) {
      console.warn('[VideoDownloader] TS->MP4 remux failed, falling back to .ts:', err);
    }
    return null;
  }

  async function downloadHlsMedia(mediaEntry, filenameBase, onProgress) {
    // Re-fetch media playlist to ensure we have the complete/latest segment list
    let entry = mediaEntry;
    try {
      const freshText = await gmFetchText(mediaEntry.url);
      const parsed = parseHlsMedia(freshText, mediaEntry.url);
      if (parsed && parsed.segments.length >= mediaEntry.segments.length) {
        entry = parsed;
      }
    } catch {}

    const segments = entry.segments;
    if (!segments || segments.length === 0) {
      throw new Error('No HLS segments found');
    }

    const isFmp4 = Boolean(entry.mapUrl) || getExt(segments[0].url) === 'm4s' || getExt(segments[0].url) === 'mp4';
    const resTag = entry.height ? `_${entry.height}p` : '';

    // Pre-fetch AES keys
    const keyCache = new Map();
    for (const seg of segments) {
      if (seg.key && !keyCache.has(seg.key.uri)) {
        const keyBuf = await gmFetchBuffer(seg.key.uri);
        keyCache.set(seg.key.uri, new Uint8Array(keyBuf));
      }
    }

    const parts = [];
    if (entry.mapUrl) {
      parts.push(await gmFetchBuffer(entry.mapUrl));
    }

    const results = new Array(segments.length);
    let completed = 0;
    let nextIndex = 0;
    const concurrency = 4;

    async function worker() {
      while (nextIndex < segments.length) {
        const idx = nextIndex++;
        const seg = segments[idx];
        let buf = await gmFetchBuffer(seg.url);
        if (seg.key) {
          const keyBytes = keyCache.get(seg.key.uri);
          buf = await decryptAes128(buf, keyBytes, seg.seq, seg.key.iv);
        }
        results[idx] = buf;
        completed++;
        onProgress(Math.round((completed / segments.length) * 95));
      }
    }

    await Promise.all(Array.from({ length: Math.min(concurrency, segments.length) }, worker));

    let outParts = parts;
    let ext = 'mp4';
    let mime = 'video/mp4';

    if (isFmp4) {
      for (const r of results) outParts.push(r);
    } else {
      onProgress(97);
      const fallbackDur = entry.totalDuration || (activeVideo && Number.isFinite(activeVideo.duration) ? activeVideo.duration : 0);
      const mp4Parts = remuxTsToMp4(results, fallbackDur);
      if (mp4Parts) {
        outParts = mp4Parts;
      } else {
        outParts = results;
        ext = 'ts';
        mime = 'video/mp2t';
      }
    }

    const filename = sanitizeFilename(`${filenameBase}${resTag}`, ext);
    onProgress(100);
    triggerBlobDownload(new Blob(outParts, { type: mime }), filename);
  }

  function pickBestHlsMedia(video) {
    const vw = video.videoWidth || 0;
    const vh = video.videoHeight || 0;

    // 1. Prefer media playlists whose segments were actually fetched most recently
    const medias = Array.from(state.hlsMedias.values());
    if (medias.length > 0) {
      medias.sort((a, b) => {
        // Exact height match with currently playing video gets top priority
        const aMatch = vh > 0 && a.height > 0 && Math.abs(a.height - vh) <= 8 ? 1 : 0;
        const bMatch = vh > 0 && b.height > 0 && Math.abs(b.height - vh) <= 8 ? 1 : 0;
        if (aMatch !== bMatch) return bMatch - aMatch;
        // Otherwise whichever playlist was actively fetching segments most recently
        if (a.lastSegmentAt !== b.lastSegmentAt) return b.lastSegmentAt - a.lastSegmentAt;
        return b.lastFetchedAt - a.lastFetchedAt;
      });
      return { type: 'media', entry: medias[0] };
    }

    // 2. If only a Master Playlist was captured (e.g. native HLS), pick variant matching videoHeight
    const masters = Array.from(state.hlsMasters.values()).sort((a, b) => b.timestamp - a.timestamp);
    if (masters.length > 0 && masters[0].variants.length > 0) {
      const variants = [...masters[0].variants];
      if (vh > 0) {
        variants.sort((a, b) => {
          const diffA = a.height ? Math.abs(a.height - vh) : 99999;
          const diffB = b.height ? Math.abs(b.height - vh) : 99999;
          if (diffA !== diffB) return diffA - diffB;
          return b.bandwidth - a.bandwidth;
        });
      } else {
        variants.sort((a, b) => b.bandwidth - a.bandwidth);
      }
      return { type: 'variant', url: variants[0].url, height: variants[0].height };
    }

    return null;
  }

  async function resolveAndDownloadVideo(video, onProgress) {
    const title = video.getAttribute('title') || video.getAttribute('aria-label') || document.title || 'video';
    const currentSrc = video.currentSrc || video.src || '';
    const vh = video.videoHeight || 0;
    const resTag = vh ? `_${vh}p` : '';

    // 1. Direct HTTP(S) video URL on the <video> element itself (exact quality playing!)
    if (currentSrc.startsWith('http')) {
      const ext = getExt(currentSrc);
      if (ext === 'm3u8' || currentSrc.toLowerCase().includes('.m3u8')) {
        const text = await gmFetchText(currentSrc);
        if (text.includes('#EXT-X-STREAM-INF')) {
          parseHlsMaster(text, currentSrc);
          const pick = pickBestHlsMedia(video);
          if (pick && pick.type === 'variant') {
            const mediaText = await gmFetchText(pick.url);
            const mediaEntry = parseHlsMedia(mediaText, pick.url);
            if (mediaEntry) {
              await downloadHlsMedia(mediaEntry, title, onProgress);
              return;
            }
          }
        } else {
          const mediaEntry = parseHlsMedia(text, currentSrc);
          if (mediaEntry) {
            await downloadHlsMedia(mediaEntry, title, onProgress);
            return;
          }
        }
      } else {
        try {
          const fileExt = DIRECT_VIDEO_EXTS.has(ext) ? ext : 'mp4';
          await downloadDirectUrl(currentSrc, sanitizeFilename(`${title}${resTag}`, fileExt), onProgress);
          return;
        } catch {}
      }
    }

    // 2. Check <source> children
    const sources = Array.from(video.querySelectorAll('source'));
    for (const srcEl of sources) {
      const sUrl = srcEl.src;
      if (sUrl && sUrl.startsWith('http') && getExt(sUrl) !== 'm3u8') {
        try {
          const fileExt = DIRECT_VIDEO_EXTS.has(getExt(sUrl)) ? getExt(sUrl) : 'mp4';
          await downloadDirectUrl(sUrl, sanitizeFilename(`${title}${resTag}`, fileExt), onProgress);
          return;
        } catch {}
      }
    }

    // 3. Intercepted HLS (most common for blob: MSE players)
    const hlsPick = pickBestHlsMedia(video);
    if (hlsPick) {
      if (hlsPick.type === 'media') {
        await downloadHlsMedia(hlsPick.entry, title, onProgress);
        return;
      }
      if (hlsPick.type === 'variant') {
        const mediaText = await gmFetchText(hlsPick.url);
        const mediaEntry = parseHlsMedia(mediaText, hlsPick.url);
        if (mediaEntry) {
          await downloadHlsMedia(mediaEntry, title, onProgress);
          return;
        }
      }
    }

    // 4. Intercepted DASH (.mpd)
    const manifests = Array.from(state.dashManifests.values()).sort((a, b) => b.timestamp - a.timestamp);
    if (manifests.length > 0 && manifests[0].representations.length > 0) {
      const reps = [...manifests[0].representations];
      if (vh > 0) {
        reps.sort((a, b) => Math.abs((a.height || 0) - vh) - Math.abs((b.height || 0) - vh));
      } else {
        reps.sort((a, b) => b.bandwidth - a.bandwidth);
      }
      for (const chosen of reps) {
        if (chosen.baseUrl) {
          try {
            const tag = chosen.height ? `_${chosen.height}p` : resTag;
            await downloadDirectUrl(chosen.baseUrl, sanitizeFilename(`${title}${tag}`, 'mp4'), onProgress);
            return;
          } catch {}
        }
      }
    }

    // 5. Intercepted direct video requests (try newest/largest valid video)
    const directs = Array.from(state.directVideos.values()).sort((a, b) => b.timestamp - a.timestamp);
    for (const best of directs) {
      try {
        await downloadDirectUrl(best.url, sanitizeFilename(`${title}${resTag}`, best.ext), onProgress);
        return;
      } catch {}
    }

    // 6. Raw MSE SourceBuffer fallback (only if it has a valid init header: MP4 ftyp or WebM EBML)
    if (currentSrc.startsWith('blob:') && state.mseBlobs.has(currentSrc)) {
      const msEntry = state.mseBlobs.get(currentSrc);
      const videoBuf = msEntry.buffers.find((b) => b.mimeType.includes('video')) || msEntry.buffers[0];
      if (videoBuf && videoBuf.chunks.length > 0) {
        const first = videoBuf.chunks[0];
        const isMp4Init = first.length >= 8 && first[4] === 0x66 && first[5] === 0x74 && first[6] === 0x79 && first[7] === 0x70;
        const isWebmInit = first.length >= 4 && first[0] === 0x1a && first[1] === 0x45 && first[2] === 0xdf && first[3] === 0xa3;
        if (isMp4Init || isWebmInit) {
          const ext = videoBuf.mimeType.includes('webm') ? 'webm' : 'mp4';
          triggerBlobDownload(
            new Blob(videoBuf.chunks, { type: videoBuf.mimeType || 'video/mp4' }),
            sanitizeFilename(`${title}${resTag}`, ext)
          );
          onProgress(100);
          return;
        }
      }
    }

    throw new Error('Video stream not found yet — try playing the video for 1–2 seconds');
  }

  // ---------------------------------------------------------------------------
  // Video Element Discovery (DOM + Shadow DOM)
  // ---------------------------------------------------------------------------
  function collectVideos(root = document, out = []) {
    if (!root || typeof root.querySelectorAll !== 'function') return out;
    const vids = root.querySelectorAll('video');
    for (const v of vids) out.push(v);

    const all = root.querySelectorAll('*');
    for (const el of all) {
      if (el.shadowRoot) {
        collectVideos(el.shadowRoot, out);
      }
    }
    return out;
  }

  function isValidVideo(v) {
    if (!v || !v.isConnected) return false;
    const rect = v.getBoundingClientRect();
    if (rect.width < MIN_VIDEO_WIDTH || rect.height < MIN_VIDEO_HEIGHT) return false;
    if (rect.bottom <= 0 || rect.top >= window.innerHeight || rect.right <= 0 || rect.left >= window.innerWidth) {
      return false;
    }
    const style = getComputedStyle(v);
    if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) {
      return false;
    }
    return Boolean(v.currentSrc || v.src || v.readyState >= 1 || v.querySelector('source'));
  }

  let activeVideo = null;
  let lastTappedVideo = null;

  function pickActiveVideo() {
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) {
      if (fsEl.tagName === 'VIDEO' && isValidVideo(fsEl)) return fsEl;
      const fsVideos = collectVideos(fsEl).filter(isValidVideo);
      if (fsVideos.length > 0) return fsVideos[0];
    }

    const candidates = collectVideos(document).filter(isValidVideo);
    if (candidates.length === 0) return null;

    if (lastTappedVideo && candidates.includes(lastTappedVideo)) {
      return lastTappedVideo;
    }

    // Prefer actively playing video
    const playing = candidates.find((v) => !v.paused && !v.ended && v.readyState >= 2);
    if (playing) return playing;

    // Otherwise largest visible video
    candidates.sort((a, b) => {
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      return rb.width * rb.height - ra.width * ra.height;
    });
    return candidates[0];
  }

  // ---------------------------------------------------------------------------
  // Floating Top-Left Button UI (Shadow DOM, Auto-Fade, Tap-to-Wake)
  // ---------------------------------------------------------------------------
  const DOWNLOAD_SVG = `<svg viewBox="0 0 512 468.553" fill="currentColor" aria-hidden="true"><path fill-rule="nonzero" d="M97.632 0h316.736c26.861 0 51.272 10.989 68.953 28.673C501.017 46.363 512 70.787 512 97.632v273.293c0 26.841-10.995 51.255-28.682 68.945-17.691 17.691-42.112 28.683-68.95 28.683H97.632c-26.845 0-51.269-10.986-68.959-28.676C10.989 422.193 0 397.785 0 370.925V97.632c0-26.867 10.983-51.281 28.667-68.965C46.351 10.983 70.765 0 97.632 0zm140.509 314.599l-3.333-105.58 36.408-1.151 3.276 103.999 42.188-43.498 26.112 25.404-87.819 90.577-85.765-88.532 26.125-25.404 42.808 44.188v-.003zM28.619 122.962H88.37l36.214-92.199c.286-.726.62-1.441.999-2.144H97.632c-18.963 0-36.218 7.77-48.731 20.282-12.512 12.513-20.282 29.768-20.282 48.731v25.33zm122.084-94.343l-37.057 94.343h108.69l36.129-91.983c.315-.798.687-1.587 1.116-2.36H150.703zm133.744 0l-37.054 94.343h105.793l36.215-92.199c.286-.726.62-1.441.998-2.144H284.447zm131.067.009l-37.051 94.334h104.918v-25.33c0-18.947-7.776-36.205-20.295-48.724-12.258-12.261-29.068-19.974-47.572-20.28zm67.867 122.947H28.619v219.35c0 18.956 7.776 36.204 20.289 48.717 12.519 12.518 29.777 20.292 48.724 20.292h316.736c18.941 0 36.196-7.78 48.715-20.299 12.518-12.518 20.298-29.773 20.298-48.71v-219.35z"/></svg>`;

  let hostEl = null;
  let btnEl = null;
  let labelEl = null;
  let fadeTimer = null;
  let isDownloading = false;

  function ensureOverlay() {
    if (hostEl && hostEl.isConnected) return;
    if (!document.documentElement) return;

    hostEl = document.createElement('vd-overlay-host');
    hostEl.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483647;display:block;visibility:visible;';
    const shadow = hostEl.attachShadow({ mode: 'open' });

    const style = document.createElement('style');
    style.textContent = `
      .vd-btn {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 2147483647;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        min-width: 38px;
        height: 38px;
        padding: 0 9px;
        box-sizing: border-box;
        border: 1px solid rgba(255, 255, 255, 0.25);
        border-radius: 10px;
        background: rgba(15, 15, 20, 0.65);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        color: #ffffff;
        cursor: pointer;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.2s ease, background 0.15s ease, transform 0.15s ease;
      }
      .vd-btn.vd-visible {
        opacity: 1;
        pointer-events: auto;
        transition: opacity 0.2s ease, background 0.15s ease, transform 0.15s ease;
      }
      .vd-btn.vd-fading {
        opacity: 0;
        pointer-events: none;
        transition: opacity 1.2s ease;
      }
      .vd-btn:active {
        transform: scale(0.94);
        background: rgba(15, 15, 20, 0.85);
      }
      .vd-btn svg {
        width: 20px;
        height: 20px;
        display: block;
        flex-shrink: 0;
      }
      .vd-label {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 12px;
        font-weight: 600;
        line-height: 1;
        white-space: nowrap;
        display: none;
      }
      .vd-label.vd-show {
        display: inline;
      }
    `;

    btnEl = document.createElement('button');
    btnEl.type = 'button';
    btnEl.className = 'vd-btn';
    btnEl.title = 'Download Video';
    btnEl.setAttribute('aria-label', 'Download Video');

    // Build SVG via createElementNS to comply with strict Trusted Types CSP (e.g. YouTube)
    const svgNS = 'http://www.w3.org/2000/svg';
    const svgEl = document.createElementNS(svgNS, 'svg');
    svgEl.setAttribute('viewBox', '0 0 512 468.553');
    svgEl.setAttribute('fill', 'currentColor');
    svgEl.setAttribute('aria-hidden', 'true');
    const pathEl = document.createElementNS(svgNS, 'path');
    pathEl.setAttribute('fill-rule', 'nonzero');
    pathEl.setAttribute('d', 'M97.632 0h316.736c26.861 0 51.272 10.989 68.953 28.673C501.017 46.363 512 70.787 512 97.632v273.293c0 26.841-10.995 51.255-28.682 68.945-17.691 17.691-42.112 28.683-68.95 28.683H97.632c-26.845 0-51.269-10.986-68.959-28.676C10.989 422.193 0 397.785 0 370.925V97.632c0-26.867 10.983-51.281 28.667-68.965C46.351 10.983 70.765 0 97.632 0zm140.509 314.599l-3.333-105.58 36.408-1.151 3.276 103.999 42.188-43.498 26.112 25.404-87.819 90.577-85.765-88.532 26.125-25.404 42.808 44.188v-.003zM28.619 122.962H88.37l36.214-92.199c.286-.726.62-1.441.999-2.144H97.632c-18.963 0-36.218 7.77-48.731 20.282-12.512 12.513-20.282 29.768-20.282 48.731v25.33zm122.084-94.343l-37.057 94.343h108.69l36.129-91.983c.315-.798.687-1.587 1.116-2.36H150.703zm133.744 0l-37.054 94.343h105.793l36.215-92.199c.286-.726.62-1.441.998-2.144H284.447zm131.067.009l-37.051 94.334h104.918v-25.33c0-18.947-7.776-36.205-20.295-48.724-12.258-12.261-29.068-19.974-47.572-20.28zm67.867 122.947H28.619v219.35c0 18.956 7.776 36.204 20.289 48.717 12.519 12.518 29.777 20.292 48.724 20.292h316.736c18.941 0 36.196-7.78 48.715-20.299 12.518-12.518 20.298-29.773 20.298-48.71v-219.35z');
    svgEl.appendChild(pathEl);

    labelEl = document.createElement('span');
    labelEl.className = 'vd-label';

    btnEl.appendChild(svgEl);
    btnEl.appendChild(labelEl);

    btnEl.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      handleDownloadClick();
    });

    // Prevent tap on button from toggling play/pause on underlying player
    btnEl.addEventListener('pointerdown', (e) => e.stopPropagation());
    btnEl.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });

    shadow.appendChild(style);
    shadow.appendChild(btnEl);

    const mountRoot = document.fullscreenElement || document.webkitFullscreenElement || document.documentElement;
    mountRoot.appendChild(hostEl);
  }

  function updateButtonPosition() {
    if (!btnEl || !activeVideo || !activeVideo.isConnected) return;
    const rect = activeVideo.getBoundingClientRect();
    if (rect.width < MIN_VIDEO_WIDTH || rect.height < MIN_VIDEO_HEIGHT) {
      hideButtonImmediately();
      return;
    }

    const left = Math.max(8, Math.min(window.innerWidth - 48, rect.left + 10));
    const top = Math.max(8, Math.min(window.innerHeight - 48, rect.top + 10));
    btnEl.style.left = `${Math.round(left)}px`;
    btnEl.style.top = `${Math.round(top)}px`;
  }

  function wakeButton() {
    if (!activeVideo) return;
    ensureOverlay();
    updateButtonPosition();
    if (!btnEl) return;

    btnEl.classList.remove('vd-fading');
    btnEl.classList.add('vd-visible');

    clearTimeout(fadeTimer);
    if (!isDownloading) {
      fadeTimer = setTimeout(() => {
        if (!isDownloading && btnEl) {
          btnEl.classList.remove('vd-visible');
          btnEl.classList.add('vd-fading');
        }
      }, FADE_DELAY_MS);
    }
  }

  function hideButtonImmediately() {
    clearTimeout(fadeTimer);
    if (btnEl) {
      btnEl.classList.remove('vd-visible', 'vd-fading');
    }
  }

  function setStatusLabel(text) {
    if (!labelEl) return;
    if (text) {
      labelEl.textContent = text;
      labelEl.classList.add('vd-show');
    } else {
      labelEl.textContent = '';
      labelEl.classList.remove('vd-show');
    }
  }

  function isYouTubeHost(host = location.hostname) {
    const h = host.toLowerCase();
    return h === 'youtube.com' || h.endsWith('.youtube.com') || h === 'youtu.be' || h.endsWith('.youtube-nocookie.com');
  }

  function getNormalizedYouTubeUrl() {
    try {
      const u = new URL(location.href);
      if (u.pathname.startsWith('/shorts/')) {
        const id = u.pathname.split('/')[2];
        if (id) return `https://www.youtube.com/watch?v=${id}`;
      }
      if (u.pathname === '/watch' && u.searchParams.get('v')) {
        return `https://www.youtube.com/watch?v=${u.searchParams.get('v')}`;
      }
      u.hostname = 'www.youtube.com';
      return u.href;
    } catch {
      return location.href;
    }
  }

  function handleExternalAutoPaste() {
    if (!/(^|\.)(y2down\.cc|cobalt\.tools|cobalt\.meowing\.de)$/i.test(location.hostname)) return false;
    if (window !== window.top) return true;

    try {
      let targetUrl = '';
      if (location.hash.startsWith('#vd=')) {
        targetUrl = decodeURIComponent(location.hash.slice(4));
        history.replaceState(null, '', location.pathname + location.search);
      }
      if (!targetUrl) {
        const pending = typeof GM_getValue === 'function' ? GM_getValue('vd_pending_cobalt', null) : null;
        if (pending && pending.url && Date.now() - pending.ts <= 60000) {
          targetUrl = pending.url;
        }
      }
      if (!targetUrl) return true;

      let attempts = 0;
      const timer = setInterval(() => {
        attempts++;
        const input = document.querySelector('#download-url, #link-area, input[name="url"], input[type="url"], input[placeholder*="url" i], input[placeholder*="link" i], input');
        if (input) {
          clearInterval(timer);
          if (typeof GM_setValue === 'function') GM_setValue('vd_pending_cobalt', null);

          const fillInput = () => {
            input.focus();
            const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
            if (setter) {
              setter.call(input, targetUrl);
            } else {
              input.value = targetUrl;
            }
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
            input.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true }));
          };

          fillInput();
          setTimeout(() => {
            if (input.value !== targetUrl) fillInput();
            const submitBtn = document.querySelector('#load, #download-button, button.btn-download, button[type="submit"], button[aria-label*="download" i]');
            if (submitBtn && !submitBtn.disabled) {
              submitBtn.click();
            }
          }, 350);
        } else if (attempts > 40) {
          clearInterval(timer);
        }
      }, 200);
    } catch {}
    return true;
  }

  async function handleDownloadClick() {
    if (isDownloading || !activeVideo) return;

    if (isYouTubeHost()) {
      const ytUrl = getNormalizedYouTubeUrl();
      try {
        if (typeof GM_setClipboard === 'function') GM_setClipboard(ytUrl);
        if (typeof GM_setValue === 'function') GM_setValue('vd_pending_cobalt', { url: ytUrl, ts: Date.now() });
      } catch {}
      window.open(`https://y2down.cc/#vd=${encodeURIComponent(ytUrl)}`, '_blank', 'noopener');
      setStatusLabel('↗');
      setTimeout(() => setStatusLabel(''), 1500);
      return;
    }

    isDownloading = true;
    clearTimeout(fadeTimer);
    wakeButton();
    setStatusLabel('...');

    try {
      await resolveAndDownloadVideo(activeVideo, (pct) => {
        setStatusLabel(pct < 100 ? `${pct}%` : '✓');
      });
      setStatusLabel('✓');
    } catch (err) {
      console.warn('[VideoDownloader]', err);
      setStatusLabel('!');
    } finally {
      setTimeout(() => {
        isDownloading = false;
        setStatusLabel('');
        wakeButton();
      }, 2000);
    }
  }

  // ---------------------------------------------------------------------------
  // Lifecycle, Tap-to-Wake, Scroll/Resize & Fullscreen Tracking
  // ---------------------------------------------------------------------------
  function refreshActiveVideo(shouldWake = false) {
    const next = pickActiveVideo();
    if (next !== activeVideo) {
      activeVideo = next;
      if (activeVideo) {
        wakeButton();
      } else {
        hideButtonImmediately();
      }
      return;
    }
    if (activeVideo) {
      updateButtonPosition();
      if (shouldWake) wakeButton();
    }
  }

  function isPointInsideRect(x, y, rect) {
    return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
  }

  function onTapOrPointer(e) {
    const pt = e.touches && e.touches[0] ? e.touches[0] : e;
    if (typeof pt.clientX !== 'number' || typeof pt.clientY !== 'number') return;

    const videos = collectVideos(document).filter(isValidVideo);
    for (const v of videos) {
      if (isPointInsideRect(pt.clientX, pt.clientY, v.getBoundingClientRect())) {
        lastTappedVideo = v;
        activeVideo = v;
        wakeButton();
        return;
      }
    }
  }

  function initObservers() {
    // Wake on tap anywhere over a video (works even if player puts a transparent overlay div on top)
    document.addEventListener('pointerdown', onTapOrPointer, true);
    document.addEventListener('touchstart', onTapOrPointer, { capture: true, passive: true });

    // Wake when playback starts or metadata loads
    document.addEventListener('play', (e) => {
      if (e.target && e.target.tagName === 'VIDEO') {
        lastTappedVideo = e.target;
        refreshActiveVideo(true);
      }
    }, true);

    document.addEventListener('loadedmetadata', (e) => {
      if (e.target && e.target.tagName === 'VIDEO') {
        refreshActiveVideo(true);
      }
    }, true);

    // Keep button glued to top-left corner on scroll/resize
    const syncPos = () => {
      if (activeVideo) updateButtonPosition();
    };
    window.addEventListener('scroll', syncPos, { capture: true, passive: true });
    window.addEventListener('resize', syncPos, { passive: true });

    // Re-parent overlay host when entering/exiting fullscreen
    const onFullscreen = () => {
      if (hostEl && hostEl.isConnected) {
        const mountRoot = document.fullscreenElement || document.webkitFullscreenElement || document.documentElement;
        if (hostEl.parentElement !== mountRoot) {
          mountRoot.appendChild(hostEl);
        }
      }
      setTimeout(() => refreshActiveVideo(true), 80);
    };
    document.addEventListener('fullscreenchange', onFullscreen);
    document.addEventListener('webkitfullscreenchange', onFullscreen);

    // Watch for dynamically added players in SPAs
    let scanScheduled = false;
    const mo = new MutationObserver(() => {
      if (scanScheduled) return;
      scanScheduled = true;
      setTimeout(() => {
        scanScheduled = false;
        refreshActiveVideo(false);
      }, 300);
    });
    if (document.documentElement) {
      mo.observe(document.documentElement, { childList: true, subtree: true });
    }

    // Periodic light sync for players that animate/resize smoothly
    setInterval(() => refreshActiveVideo(false), 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      if (handleExternalAutoPaste()) return;
      initObservers();
      refreshActiveVideo(true);
    }, { once: true });
  } else {
    if (!handleExternalAutoPaste()) {
      initObservers();
      refreshActiveVideo(true);
    }
  }
})();
