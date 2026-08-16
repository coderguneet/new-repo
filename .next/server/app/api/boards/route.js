/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/boards/route";
exports.ids = ["app/api/boards/route"];
exports.modules = {

/***/ "mongoose":
/*!***************************!*\
  !*** external "mongoose" ***!
  \***************************/
/***/ ((module) => {

"use strict";
module.exports = require("mongoose");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "../app-render/after-task-async-storage.external":
/*!***********************************************************************************!*\
  !*** external "next/dist/server/app-render/after-task-async-storage.external.js" ***!
  \***********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/after-task-async-storage.external.js");

/***/ }),

/***/ "../app-render/work-async-storage.external":
/*!*****************************************************************************!*\
  !*** external "next/dist/server/app-render/work-async-storage.external.js" ***!
  \*****************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-async-storage.external.js");

/***/ }),

/***/ "./work-unit-async-storage.external":
/*!**********************************************************************************!*\
  !*** external "next/dist/server/app-render/work-unit-async-storage.external.js" ***!
  \**********************************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/server/app-render/work-unit-async-storage.external.js");

/***/ }),

/***/ "buffer":
/*!*************************!*\
  !*** external "buffer" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("buffer");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("crypto");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("stream");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("util");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fboards%2Froute&page=%2Fapi%2Fboards%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fboards%2Froute.ts&appDir=%2Fhome%2Fguneet-singh%2FDocuments%2Ffinal%20hai%20ab%20bas%2Fmeranivas-kanban-next%2Fapp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=%2Fhome%2Fguneet-singh%2FDocuments%2Ffinal%20hai%20ab%20bas%2Fmeranivas-kanban-next&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fboards%2Froute&page=%2Fapi%2Fboards%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fboards%2Froute.ts&appDir=%2Fhome%2Fguneet-singh%2FDocuments%2Ffinal%20hai%20ab%20bas%2Fmeranivas-kanban-next%2Fapp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=%2Fhome%2Fguneet-singh%2FDocuments%2Ffinal%20hai%20ab%20bas%2Fmeranivas-kanban-next&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   workAsyncStorage: () => (/* binding */ workAsyncStorage),\n/* harmony export */   workUnitAsyncStorage: () => (/* binding */ workUnitAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/route-kind */ \"(rsc)/./node_modules/next/dist/server/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _home_guneet_singh_Documents_final_hai_ab_bas_meranivas_kanban_next_app_api_boards_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/boards/route.ts */ \"(rsc)/./app/api/boards/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/boards/route\",\n        pathname: \"/api/boards\",\n        filename: \"route\",\n        bundlePath: \"app/api/boards/route\"\n    },\n    resolvedPagePath: \"/home/guneet-singh/Documents/final hai ab bas/meranivas-kanban-next/app/api/boards/route.ts\",\n    nextConfigOutput,\n    userland: _home_guneet_singh_Documents_final_hai_ab_bas_meranivas_kanban_next_app_api_boards_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { workAsyncStorage, workUnitAsyncStorage, serverHooks } = routeModule;\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        workAsyncStorage,\n        workUnitAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIvaW5kZXguanM/bmFtZT1hcHAlMkZhcGklMkZib2FyZHMlMkZyb3V0ZSZwYWdlPSUyRmFwaSUyRmJvYXJkcyUyRnJvdXRlJmFwcFBhdGhzPSZwYWdlUGF0aD1wcml2YXRlLW5leHQtYXBwLWRpciUyRmFwaSUyRmJvYXJkcyUyRnJvdXRlLnRzJmFwcERpcj0lMkZob21lJTJGZ3VuZWV0LXNpbmdoJTJGRG9jdW1lbnRzJTJGZmluYWwlMjBoYWklMjBhYiUyMGJhcyUyRm1lcmFuaXZhcy1rYW5iYW4tbmV4dCUyRmFwcCZwYWdlRXh0ZW5zaW9ucz10c3gmcGFnZUV4dGVuc2lvbnM9dHMmcGFnZUV4dGVuc2lvbnM9anN4JnBhZ2VFeHRlbnNpb25zPWpzJnJvb3REaXI9JTJGaG9tZSUyRmd1bmVldC1zaW5naCUyRkRvY3VtZW50cyUyRmZpbmFsJTIwaGFpJTIwYWIlMjBiYXMlMkZtZXJhbml2YXMta2FuYmFuLW5leHQmaXNEZXY9dHJ1ZSZ0c2NvbmZpZ1BhdGg9dHNjb25maWcuanNvbiZiYXNlUGF0aD0mYXNzZXRQcmVmaXg9Jm5leHRDb25maWdPdXRwdXQ9JnByZWZlcnJlZFJlZ2lvbj0mbWlkZGxld2FyZUNvbmZpZz1lMzAlM0QhIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7O0FBQStGO0FBQ3ZDO0FBQ3FCO0FBQzJDO0FBQ3hIO0FBQ0E7QUFDQTtBQUNBLHdCQUF3Qix5R0FBbUI7QUFDM0M7QUFDQSxjQUFjLGtFQUFTO0FBQ3ZCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0E7QUFDQSxZQUFZO0FBQ1osQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBLFFBQVEsc0RBQXNEO0FBQzlEO0FBQ0EsV0FBVyw0RUFBVztBQUN0QjtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQzBGOztBQUUxRiIsInNvdXJjZXMiOlsiIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcFJvdXRlUm91dGVNb2R1bGUgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9yb3V0ZS1tb2R1bGVzL2FwcC1yb3V0ZS9tb2R1bGUuY29tcGlsZWRcIjtcbmltcG9ydCB7IFJvdXRlS2luZCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL3JvdXRlLWtpbmRcIjtcbmltcG9ydCB7IHBhdGNoRmV0Y2ggYXMgX3BhdGNoRmV0Y2ggfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9saWIvcGF0Y2gtZmV0Y2hcIjtcbmltcG9ydCAqIGFzIHVzZXJsYW5kIGZyb20gXCIvaG9tZS9ndW5lZXQtc2luZ2gvRG9jdW1lbnRzL2ZpbmFsIGhhaSBhYiBiYXMvbWVyYW5pdmFzLWthbmJhbi1uZXh0L2FwcC9hcGkvYm9hcmRzL3JvdXRlLnRzXCI7XG4vLyBXZSBpbmplY3QgdGhlIG5leHRDb25maWdPdXRwdXQgaGVyZSBzbyB0aGF0IHdlIGNhbiB1c2UgdGhlbSBpbiB0aGUgcm91dGVcbi8vIG1vZHVsZS5cbmNvbnN0IG5leHRDb25maWdPdXRwdXQgPSBcIlwiXG5jb25zdCByb3V0ZU1vZHVsZSA9IG5ldyBBcHBSb3V0ZVJvdXRlTW9kdWxlKHtcbiAgICBkZWZpbml0aW9uOiB7XG4gICAgICAgIGtpbmQ6IFJvdXRlS2luZC5BUFBfUk9VVEUsXG4gICAgICAgIHBhZ2U6IFwiL2FwaS9ib2FyZHMvcm91dGVcIixcbiAgICAgICAgcGF0aG5hbWU6IFwiL2FwaS9ib2FyZHNcIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL2JvYXJkcy9yb3V0ZVwiXG4gICAgfSxcbiAgICByZXNvbHZlZFBhZ2VQYXRoOiBcIi9ob21lL2d1bmVldC1zaW5naC9Eb2N1bWVudHMvZmluYWwgaGFpIGFiIGJhcy9tZXJhbml2YXMta2FuYmFuLW5leHQvYXBwL2FwaS9ib2FyZHMvcm91dGUudHNcIixcbiAgICBuZXh0Q29uZmlnT3V0cHV0LFxuICAgIHVzZXJsYW5kXG59KTtcbi8vIFB1bGwgb3V0IHRoZSBleHBvcnRzIHRoYXQgd2UgbmVlZCB0byBleHBvc2UgZnJvbSB0aGUgbW9kdWxlLiBUaGlzIHNob3VsZFxuLy8gYmUgZWxpbWluYXRlZCB3aGVuIHdlJ3ZlIG1vdmVkIHRoZSBvdGhlciByb3V0ZXMgdG8gdGhlIG5ldyBmb3JtYXQuIFRoZXNlXG4vLyBhcmUgdXNlZCB0byBob29rIGludG8gdGhlIHJvdXRlLlxuY29uc3QgeyB3b3JrQXN5bmNTdG9yYWdlLCB3b3JrVW5pdEFzeW5jU3RvcmFnZSwgc2VydmVySG9va3MgfSA9IHJvdXRlTW9kdWxlO1xuZnVuY3Rpb24gcGF0Y2hGZXRjaCgpIHtcbiAgICByZXR1cm4gX3BhdGNoRmV0Y2goe1xuICAgICAgICB3b3JrQXN5bmNTdG9yYWdlLFxuICAgICAgICB3b3JrVW5pdEFzeW5jU3RvcmFnZVxuICAgIH0pO1xufVxuZXhwb3J0IHsgcm91dGVNb2R1bGUsIHdvcmtBc3luY1N0b3JhZ2UsIHdvcmtVbml0QXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcywgcGF0Y2hGZXRjaCwgIH07XG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPWFwcC1yb3V0ZS5qcy5tYXAiXSwibmFtZXMiOltdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fboards%2Froute&page=%2Fapi%2Fboards%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fboards%2Froute.ts&appDir=%2Fhome%2Fguneet-singh%2FDocuments%2Ffinal%20hai%20ab%20bas%2Fmeranivas-kanban-next%2Fapp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=%2Fhome%2Fguneet-singh%2FDocuments%2Ffinal%20hai%20ab%20bas%2Fmeranivas-kanban-next&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "(ssr)/./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true!":
/*!******************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-flight-client-entry-loader.js?server=true! ***!
  \******************************************************************************************************/
/***/ (() => {



/***/ }),

/***/ "(rsc)/./app/api/boards/route.ts":
/*!*********************************!*\
  !*** ./app/api/boards/route.ts ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ GET),\n/* harmony export */   POST: () => (/* binding */ POST)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var _lib_db__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/lib/db */ \"(rsc)/./lib/db.ts\");\n/* harmony import */ var _lib_models__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/lib/models */ \"(rsc)/./lib/models.ts\");\n/* harmony import */ var _lib_auth__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/lib/auth */ \"(rsc)/./lib/auth.ts\");\n\n\n\n\nconst GET = (0,_lib_auth__WEBPACK_IMPORTED_MODULE_3__.withAuth)(async ()=>{\n    await (0,_lib_db__WEBPACK_IMPORTED_MODULE_1__.connectDB)();\n    const boards = await _lib_models__WEBPACK_IMPORTED_MODULE_2__.Board.find();\n    return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json(boards);\n});\nconst POST = (0,_lib_auth__WEBPACK_IMPORTED_MODULE_3__.withAdmin)(async (req)=>{\n    try {\n        await (0,_lib_db__WEBPACK_IMPORTED_MODULE_1__.connectDB)();\n        const { name } = await req.json();\n        const board = new _lib_models__WEBPACK_IMPORTED_MODULE_2__.Board({\n            name\n        });\n        await board.save();\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json(board, {\n            status: 201\n        });\n    } catch (err) {\n        return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n            error: err.message\n        }, {\n            status: 400\n        });\n    }\n});\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL2JvYXJkcy9yb3V0ZS50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7QUFBd0Q7QUFDbkI7QUFDQTtBQUNZO0FBRTFDLE1BQU1LLE1BQU1GLG1EQUFRQSxDQUFDO0lBQzFCLE1BQU1GLGtEQUFTQTtJQUNmLE1BQU1LLFNBQVMsTUFBTUosOENBQUtBLENBQUNLLElBQUk7SUFDL0IsT0FBT1AscURBQVlBLENBQUNRLElBQUksQ0FBQ0Y7QUFDM0IsR0FBRztBQUVJLE1BQU1HLE9BQU9MLG9EQUFTQSxDQUFDLE9BQU9NO0lBQ25DLElBQUk7UUFDRixNQUFNVCxrREFBU0E7UUFDZixNQUFNLEVBQUVVLElBQUksRUFBRSxHQUFHLE1BQU1ELElBQUlGLElBQUk7UUFDL0IsTUFBTUksUUFBUSxJQUFJViw4Q0FBS0EsQ0FBQztZQUFFUztRQUFLO1FBQy9CLE1BQU1DLE1BQU1DLElBQUk7UUFDaEIsT0FBT2IscURBQVlBLENBQUNRLElBQUksQ0FBQ0ksT0FBTztZQUFFRSxRQUFRO1FBQUk7SUFDaEQsRUFBRSxPQUFPQyxLQUFVO1FBQ2pCLE9BQU9mLHFEQUFZQSxDQUFDUSxJQUFJLENBQUM7WUFBRVEsT0FBT0QsSUFBSUUsT0FBTztRQUFDLEdBQUc7WUFBRUgsUUFBUTtRQUFJO0lBQ2pFO0FBQ0YsR0FBRyIsInNvdXJjZXMiOlsiL2hvbWUvZ3VuZWV0LXNpbmdoL0RvY3VtZW50cy9maW5hbCBoYWkgYWIgYmFzL21lcmFuaXZhcy1rYW5iYW4tbmV4dC9hcHAvYXBpL2JvYXJkcy9yb3V0ZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBOZXh0UmVxdWVzdCwgTmV4dFJlc3BvbnNlIH0gZnJvbSAnbmV4dC9zZXJ2ZXInO1xuaW1wb3J0IHsgY29ubmVjdERCIH0gZnJvbSAnQC9saWIvZGInO1xuaW1wb3J0IHsgQm9hcmQgfSBmcm9tICdAL2xpYi9tb2RlbHMnO1xuaW1wb3J0IHsgd2l0aEF1dGgsIHdpdGhBZG1pbiB9IGZyb20gJ0AvbGliL2F1dGgnO1xuXG5leHBvcnQgY29uc3QgR0VUID0gd2l0aEF1dGgoYXN5bmMgKCkgPT4ge1xuICBhd2FpdCBjb25uZWN0REIoKTtcbiAgY29uc3QgYm9hcmRzID0gYXdhaXQgQm9hcmQuZmluZCgpO1xuICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oYm9hcmRzKTtcbn0pO1xuXG5leHBvcnQgY29uc3QgUE9TVCA9IHdpdGhBZG1pbihhc3luYyAocmVxOiBOZXh0UmVxdWVzdCkgPT4ge1xuICB0cnkge1xuICAgIGF3YWl0IGNvbm5lY3REQigpO1xuICAgIGNvbnN0IHsgbmFtZSB9ID0gYXdhaXQgcmVxLmpzb24oKTtcbiAgICBjb25zdCBib2FyZCA9IG5ldyBCb2FyZCh7IG5hbWUgfSk7XG4gICAgYXdhaXQgYm9hcmQuc2F2ZSgpO1xuICAgIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbihib2FyZCwgeyBzdGF0dXM6IDIwMSB9KTtcbiAgfSBjYXRjaCAoZXJyOiBhbnkpIHtcbiAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogZXJyLm1lc3NhZ2UgfSwgeyBzdGF0dXM6IDQwMCB9KTtcbiAgfVxufSk7XG4iXSwibmFtZXMiOlsiTmV4dFJlc3BvbnNlIiwiY29ubmVjdERCIiwiQm9hcmQiLCJ3aXRoQXV0aCIsIndpdGhBZG1pbiIsIkdFVCIsImJvYXJkcyIsImZpbmQiLCJqc29uIiwiUE9TVCIsInJlcSIsIm5hbWUiLCJib2FyZCIsInNhdmUiLCJzdGF0dXMiLCJlcnIiLCJlcnJvciIsIm1lc3NhZ2UiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./app/api/boards/route.ts\n");

/***/ }),

/***/ "(rsc)/./lib/auth.ts":
/*!*********************!*\
  !*** ./lib/auth.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   signToken: () => (/* binding */ signToken),\n/* harmony export */   verifyToken: () => (/* binding */ verifyToken),\n/* harmony export */   withAdmin: () => (/* binding */ withAdmin),\n/* harmony export */   withAuth: () => (/* binding */ withAuth)\n/* harmony export */ });\n/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jsonwebtoken */ \"(rsc)/./node_modules/jsonwebtoken/index.js\");\n/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n\n\nconst JWT_SECRET = process.env.JWT_SECRET;\nfunction signToken(payload) {\n    if (!JWT_SECRET) throw new Error('JWT_SECRET environment variable is not set');\n    return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default().sign(payload, JWT_SECRET, {\n        expiresIn: '7d'\n    });\n}\n// Verifies the token from the Authorization header.\n// Returns the decoded payload, or null if invalid/missing.\nfunction verifyToken(req) {\n    if (!JWT_SECRET) return null;\n    const authHeader = req.headers.get('Authorization');\n    if (!authHeader?.startsWith('Bearer ')) return null;\n    const token = authHeader.slice(7);\n    try {\n        return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default().verify(token, JWT_SECRET);\n    } catch  {\n        return null;\n    }\n}\nfunction withAuth(handler) {\n    return async (req)=>{\n        const user = verifyToken(req);\n        if (!user) {\n            return next_server__WEBPACK_IMPORTED_MODULE_1__.NextResponse.json({\n                error: 'Unauthorized'\n            }, {\n                status: 401\n            });\n        }\n        return handler(req, user);\n    };\n}\nfunction withAdmin(handler) {\n    return async (req)=>{\n        const user = verifyToken(req);\n        if (!user) {\n            return next_server__WEBPACK_IMPORTED_MODULE_1__.NextResponse.json({\n                error: 'Unauthorized'\n            }, {\n                status: 401\n            });\n        }\n        if (user.role !== 'Admin') {\n            return next_server__WEBPACK_IMPORTED_MODULE_1__.NextResponse.json({\n                error: 'Forbidden: Requires Admin role'\n            }, {\n                status: 403\n            });\n        }\n        return handler(req, user);\n    };\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvYXV0aC50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7O0FBQStCO0FBQ3lCO0FBRXhELE1BQU1FLGFBQWFDLFFBQVFDLEdBQUcsQ0FBQ0YsVUFBVTtBQVFsQyxTQUFTRyxVQUFVQyxPQUFxQjtJQUM3QyxJQUFJLENBQUNKLFlBQVksTUFBTSxJQUFJSyxNQUFNO0lBQ2pDLE9BQU9QLHdEQUFRLENBQUNNLFNBQVNKLFlBQVk7UUFBRU8sV0FBVztJQUFLO0FBQ3pEO0FBRUEsb0RBQW9EO0FBQ3BELDJEQUEyRDtBQUNwRCxTQUFTQyxZQUFZQyxHQUFnQjtJQUMxQyxJQUFJLENBQUNULFlBQVksT0FBTztJQUN4QixNQUFNVSxhQUFhRCxJQUFJRSxPQUFPLENBQUNDLEdBQUcsQ0FBQztJQUNuQyxJQUFJLENBQUNGLFlBQVlHLFdBQVcsWUFBWSxPQUFPO0lBRS9DLE1BQU1DLFFBQVFKLFdBQVdLLEtBQUssQ0FBQztJQUMvQixJQUFJO1FBQ0YsT0FBT2pCLDBEQUFVLENBQUNnQixPQUFPZDtJQUMzQixFQUFFLE9BQU07UUFDTixPQUFPO0lBQ1Q7QUFDRjtBQU1PLFNBQVNpQixTQUFTQyxPQUFvQjtJQUMzQyxPQUFPLE9BQU9UO1FBQ1osTUFBTVUsT0FBT1gsWUFBWUM7UUFDekIsSUFBSSxDQUFDVSxNQUFNO1lBQ1QsT0FBT3BCLHFEQUFZQSxDQUFDcUIsSUFBSSxDQUFDO2dCQUFFQyxPQUFPO1lBQWUsR0FBRztnQkFBRUMsUUFBUTtZQUFJO1FBQ3BFO1FBQ0EsT0FBT0osUUFBUVQsS0FBS1U7SUFDdEI7QUFDRjtBQUVPLFNBQVNJLFVBQVVMLE9BQW9CO0lBQzVDLE9BQU8sT0FBT1Q7UUFDWixNQUFNVSxPQUFPWCxZQUFZQztRQUN6QixJQUFJLENBQUNVLE1BQU07WUFDVCxPQUFPcEIscURBQVlBLENBQUNxQixJQUFJLENBQUM7Z0JBQUVDLE9BQU87WUFBZSxHQUFHO2dCQUFFQyxRQUFRO1lBQUk7UUFDcEU7UUFDQSxJQUFJSCxLQUFLSyxJQUFJLEtBQUssU0FBUztZQUN6QixPQUFPekIscURBQVlBLENBQUNxQixJQUFJLENBQUM7Z0JBQUVDLE9BQU87WUFBaUMsR0FBRztnQkFBRUMsUUFBUTtZQUFJO1FBQ3RGO1FBQ0EsT0FBT0osUUFBUVQsS0FBS1U7SUFDdEI7QUFDRiIsInNvdXJjZXMiOlsiL2hvbWUvZ3VuZWV0LXNpbmdoL0RvY3VtZW50cy9maW5hbCBoYWkgYWIgYmFzL21lcmFuaXZhcy1rYW5iYW4tbmV4dC9saWIvYXV0aC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgand0IGZyb20gJ2pzb253ZWJ0b2tlbic7XG5pbXBvcnQgeyBOZXh0UmVxdWVzdCwgTmV4dFJlc3BvbnNlIH0gZnJvbSAnbmV4dC9zZXJ2ZXInO1xuXG5jb25zdCBKV1RfU0VDUkVUID0gcHJvY2Vzcy5lbnYuSldUX1NFQ1JFVDtcblxuZXhwb3J0IGludGVyZmFjZSBUb2tlblBheWxvYWQge1xuICB1c2VySWQ6IHN0cmluZztcbiAgZW1haWw6ICBzdHJpbmc7XG4gIHJvbGU6ICAgJ0FkbWluJyB8ICdNZW1iZXInO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2lnblRva2VuKHBheWxvYWQ6IFRva2VuUGF5bG9hZCk6IHN0cmluZyB7XG4gIGlmICghSldUX1NFQ1JFVCkgdGhyb3cgbmV3IEVycm9yKCdKV1RfU0VDUkVUIGVudmlyb25tZW50IHZhcmlhYmxlIGlzIG5vdCBzZXQnKTtcbiAgcmV0dXJuIGp3dC5zaWduKHBheWxvYWQsIEpXVF9TRUNSRVQsIHsgZXhwaXJlc0luOiAnN2QnIH0pO1xufVxuXG4vLyBWZXJpZmllcyB0aGUgdG9rZW4gZnJvbSB0aGUgQXV0aG9yaXphdGlvbiBoZWFkZXIuXG4vLyBSZXR1cm5zIHRoZSBkZWNvZGVkIHBheWxvYWQsIG9yIG51bGwgaWYgaW52YWxpZC9taXNzaW5nLlxuZXhwb3J0IGZ1bmN0aW9uIHZlcmlmeVRva2VuKHJlcTogTmV4dFJlcXVlc3QpOiBUb2tlblBheWxvYWQgfCBudWxsIHtcbiAgaWYgKCFKV1RfU0VDUkVUKSByZXR1cm4gbnVsbDtcbiAgY29uc3QgYXV0aEhlYWRlciA9IHJlcS5oZWFkZXJzLmdldCgnQXV0aG9yaXphdGlvbicpO1xuICBpZiAoIWF1dGhIZWFkZXI/LnN0YXJ0c1dpdGgoJ0JlYXJlciAnKSkgcmV0dXJuIG51bGw7XG5cbiAgY29uc3QgdG9rZW4gPSBhdXRoSGVhZGVyLnNsaWNlKDcpO1xuICB0cnkge1xuICAgIHJldHVybiBqd3QudmVyaWZ5KHRva2VuLCBKV1RfU0VDUkVUKSBhcyBUb2tlblBheWxvYWQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBudWxsO1xuICB9XG59XG5cbi8vIFdyYXBzIGEgcm91dGUgaGFuZGxlcjogcmV0dXJucyA0MDEgaWYgdG9rZW4gaXMgbWlzc2luZy9pbnZhbGlkLlxuLy8gVXNhZ2U6IGV4cG9ydCBjb25zdCBHRVQgPSB3aXRoQXV0aChhc3luYyAocmVxLCB1c2VyKSA9PiB7IC4uLiB9KVxudHlwZSBBdXRoSGFuZGxlciA9IChyZXE6IE5leHRSZXF1ZXN0LCB1c2VyOiBUb2tlblBheWxvYWQpID0+IFByb21pc2U8TmV4dFJlc3BvbnNlPjtcblxuZXhwb3J0IGZ1bmN0aW9uIHdpdGhBdXRoKGhhbmRsZXI6IEF1dGhIYW5kbGVyKSB7XG4gIHJldHVybiBhc3luYyAocmVxOiBOZXh0UmVxdWVzdCkgPT4ge1xuICAgIGNvbnN0IHVzZXIgPSB2ZXJpZnlUb2tlbihyZXEpO1xuICAgIGlmICghdXNlcikge1xuICAgICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgZXJyb3I6ICdVbmF1dGhvcml6ZWQnIH0sIHsgc3RhdHVzOiA0MDEgfSk7XG4gICAgfVxuICAgIHJldHVybiBoYW5kbGVyKHJlcSwgdXNlcik7XG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB3aXRoQWRtaW4oaGFuZGxlcjogQXV0aEhhbmRsZXIpIHtcbiAgcmV0dXJuIGFzeW5jIChyZXE6IE5leHRSZXF1ZXN0KSA9PiB7XG4gICAgY29uc3QgdXNlciA9IHZlcmlmeVRva2VuKHJlcSk7XG4gICAgaWYgKCF1c2VyKSB7XG4gICAgICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBlcnJvcjogJ1VuYXV0aG9yaXplZCcgfSwgeyBzdGF0dXM6IDQwMSB9KTtcbiAgICB9XG4gICAgaWYgKHVzZXIucm9sZSAhPT0gJ0FkbWluJykge1xuICAgICAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgZXJyb3I6ICdGb3JiaWRkZW46IFJlcXVpcmVzIEFkbWluIHJvbGUnIH0sIHsgc3RhdHVzOiA0MDMgfSk7XG4gICAgfVxuICAgIHJldHVybiBoYW5kbGVyKHJlcSwgdXNlcik7XG4gIH07XG59XG4iXSwibmFtZXMiOlsiand0IiwiTmV4dFJlc3BvbnNlIiwiSldUX1NFQ1JFVCIsInByb2Nlc3MiLCJlbnYiLCJzaWduVG9rZW4iLCJwYXlsb2FkIiwiRXJyb3IiLCJzaWduIiwiZXhwaXJlc0luIiwidmVyaWZ5VG9rZW4iLCJyZXEiLCJhdXRoSGVhZGVyIiwiaGVhZGVycyIsImdldCIsInN0YXJ0c1dpdGgiLCJ0b2tlbiIsInNsaWNlIiwidmVyaWZ5Iiwid2l0aEF1dGgiLCJoYW5kbGVyIiwidXNlciIsImpzb24iLCJlcnJvciIsInN0YXR1cyIsIndpdGhBZG1pbiIsInJvbGUiXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./lib/auth.ts\n");

/***/ }),

/***/ "(rsc)/./lib/db.ts":
/*!*******************!*\
  !*** ./lib/db.ts ***!
  \*******************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   connectDB: () => (/* binding */ connectDB)\n/* harmony export */ });\n/* harmony import */ var mongoose__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! mongoose */ \"mongoose\");\n/* harmony import */ var mongoose__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(mongoose__WEBPACK_IMPORTED_MODULE_0__);\n\nconst cached = global._mongooseCache ?? {\n    conn: null,\n    promise: null\n};\nglobal._mongooseCache = cached;\nasync function connectDB() {\n    if (cached.conn) return cached.conn;\n    const uri = process.env.MONGO_URI;\n    if (!uri) throw new Error('MONGO_URI environment variable is not set');\n    if (!cached.promise) {\n        cached.promise = mongoose__WEBPACK_IMPORTED_MODULE_0___default().connect(uri).then((m)=>m);\n    }\n    cached.conn = await cached.promise;\n    return cached.conn;\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvZGIudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBQWdDO0FBVWhDLE1BQU1DLFNBQVNDLE9BQU9DLGNBQWMsSUFBSTtJQUFFQyxNQUFNO0lBQU1DLFNBQVM7QUFBSztBQUNwRUgsT0FBT0MsY0FBYyxHQUFHRjtBQUVqQixlQUFlSztJQUNwQixJQUFJTCxPQUFPRyxJQUFJLEVBQUUsT0FBT0gsT0FBT0csSUFBSTtJQUVuQyxNQUFNRyxNQUFNQyxRQUFRQyxHQUFHLENBQUNDLFNBQVM7SUFDakMsSUFBSSxDQUFDSCxLQUFLLE1BQU0sSUFBSUksTUFBTTtJQUUxQixJQUFJLENBQUNWLE9BQU9JLE9BQU8sRUFBRTtRQUNuQkosT0FBT0ksT0FBTyxHQUFHTCx1REFBZ0IsQ0FBQ08sS0FBS00sSUFBSSxDQUFDQyxDQUFBQSxJQUFLQTtJQUNuRDtJQUVBYixPQUFPRyxJQUFJLEdBQUcsTUFBTUgsT0FBT0ksT0FBTztJQUNsQyxPQUFPSixPQUFPRyxJQUFJO0FBQ3BCIiwic291cmNlcyI6WyIvaG9tZS9ndW5lZXQtc2luZ2gvRG9jdW1lbnRzL2ZpbmFsIGhhaSBhYiBiYXMvbWVyYW5pdmFzLWthbmJhbi1uZXh0L2xpYi9kYi50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgbW9uZ29vc2UgZnJvbSAnbW9uZ29vc2UnO1xuXG4vLyBJbiBzZXJ2ZXJsZXNzLCBlYWNoIGZ1bmN0aW9uIGludm9jYXRpb24gbWF5IHJldXNlIGFuIGV4aXN0aW5nIGNvbm5lY3Rpb25cbi8vIG9yIGNyZWF0ZSBhIG5ldyBvbmUuIFdlIGNhY2hlIHRoZSBjb25uZWN0aW9uIHByb21pc2UgdG8gYXZvaWRcbi8vIGNyZWF0aW5nIG11bHRpcGxlIGNvbm5lY3Rpb25zIG9uIHJhcGlkIGludm9jYXRpb25zLlxuZGVjbGFyZSBnbG9iYWwge1xuICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tdmFyXG4gIHZhciBfbW9uZ29vc2VDYWNoZTogeyBjb25uOiB0eXBlb2YgbW9uZ29vc2UgfCBudWxsOyBwcm9taXNlOiBQcm9taXNlPHR5cGVvZiBtb25nb29zZT4gfCBudWxsIH07XG59XG5cbmNvbnN0IGNhY2hlZCA9IGdsb2JhbC5fbW9uZ29vc2VDYWNoZSA/PyB7IGNvbm46IG51bGwsIHByb21pc2U6IG51bGwgfTtcbmdsb2JhbC5fbW9uZ29vc2VDYWNoZSA9IGNhY2hlZDtcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGNvbm5lY3REQigpIHtcbiAgaWYgKGNhY2hlZC5jb25uKSByZXR1cm4gY2FjaGVkLmNvbm47XG5cbiAgY29uc3QgdXJpID0gcHJvY2Vzcy5lbnYuTU9OR09fVVJJO1xuICBpZiAoIXVyaSkgdGhyb3cgbmV3IEVycm9yKCdNT05HT19VUkkgZW52aXJvbm1lbnQgdmFyaWFibGUgaXMgbm90IHNldCcpO1xuXG4gIGlmICghY2FjaGVkLnByb21pc2UpIHtcbiAgICBjYWNoZWQucHJvbWlzZSA9IG1vbmdvb3NlLmNvbm5lY3QodXJpKS50aGVuKG0gPT4gbSk7XG4gIH1cblxuICBjYWNoZWQuY29ubiA9IGF3YWl0IGNhY2hlZC5wcm9taXNlO1xuICByZXR1cm4gY2FjaGVkLmNvbm47XG59XG4iXSwibmFtZXMiOlsibW9uZ29vc2UiLCJjYWNoZWQiLCJnbG9iYWwiLCJfbW9uZ29vc2VDYWNoZSIsImNvbm4iLCJwcm9taXNlIiwiY29ubmVjdERCIiwidXJpIiwicHJvY2VzcyIsImVudiIsIk1PTkdPX1VSSSIsIkVycm9yIiwiY29ubmVjdCIsInRoZW4iLCJtIl0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./lib/db.ts\n");

/***/ }),

/***/ "(rsc)/./lib/models.ts":
/*!***********************!*\
  !*** ./lib/models.ts ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Activity: () => (/* binding */ Activity),\n/* harmony export */   Board: () => (/* binding */ Board),\n/* harmony export */   Task: () => (/* binding */ Task),\n/* harmony export */   User: () => (/* binding */ User)\n/* harmony export */ });\n/* harmony import */ var mongoose__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! mongoose */ \"mongoose\");\n/* harmony import */ var mongoose__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(mongoose__WEBPACK_IMPORTED_MODULE_0__);\n\n// Guard against model re-registration in hot-reload / serverless environments\n// mongoose.models caches compiled models; we only compile if not already done.\nconst userSchema = new (mongoose__WEBPACK_IMPORTED_MODULE_0___default().Schema)({\n    email: {\n        type: String,\n        required: true,\n        unique: true\n    },\n    password: {\n        type: String,\n        required: true\n    },\n    role: {\n        type: String,\n        enum: [\n            'Admin',\n            'Member'\n        ],\n        default: 'Member'\n    }\n});\nconst boardSchema = new (mongoose__WEBPACK_IMPORTED_MODULE_0___default().Schema)({\n    name: {\n        type: String,\n        required: true\n    },\n    columns: {\n        type: [\n            String\n        ],\n        default: [\n            'To Do',\n            'In Progress',\n            'Review',\n            'Done'\n        ]\n    }\n});\nconst taskSchema = new (mongoose__WEBPACK_IMPORTED_MODULE_0___default().Schema)({\n    title: {\n        type: String,\n        required: true\n    },\n    description: {\n        type: String,\n        default: ''\n    },\n    priority: {\n        type: String,\n        enum: [\n            'Low',\n            'Medium',\n            'High'\n        ],\n        default: 'Medium'\n    },\n    status: {\n        type: String,\n        default: 'To Do'\n    },\n    assigneeId: {\n        type: (mongoose__WEBPACK_IMPORTED_MODULE_0___default().Schema).Types.ObjectId,\n        ref: 'User'\n    },\n    boardId: {\n        type: (mongoose__WEBPACK_IMPORTED_MODULE_0___default().Schema).Types.ObjectId,\n        ref: 'Board',\n        required: true\n    },\n    dueDate: {\n        type: Date\n    },\n    comments: [\n        {\n            text: {\n                type: String,\n                required: true\n            },\n            userId: {\n                type: (mongoose__WEBPACK_IMPORTED_MODULE_0___default().Schema).Types.ObjectId,\n                ref: 'User'\n            },\n            createdAt: {\n                type: Date,\n                default: Date.now\n            }\n        }\n    ]\n}, {\n    timestamps: true\n});\nconst activitySchema = new (mongoose__WEBPACK_IMPORTED_MODULE_0___default().Schema)({\n    taskId: {\n        type: (mongoose__WEBPACK_IMPORTED_MODULE_0___default().Schema).Types.ObjectId,\n        ref: 'Task',\n        required: true\n    },\n    action: {\n        type: String,\n        required: true\n    },\n    details: {\n        type: String\n    },\n    userId: {\n        type: (mongoose__WEBPACK_IMPORTED_MODULE_0___default().Schema).Types.ObjectId,\n        ref: 'User',\n        required: true\n    },\n    createdAt: {\n        type: Date,\n        default: Date.now\n    }\n});\nconst User = (mongoose__WEBPACK_IMPORTED_MODULE_0___default().models).User ?? mongoose__WEBPACK_IMPORTED_MODULE_0___default().model('User', userSchema);\nconst Board = (mongoose__WEBPACK_IMPORTED_MODULE_0___default().models).Board ?? mongoose__WEBPACK_IMPORTED_MODULE_0___default().model('Board', boardSchema);\nconst Task = (mongoose__WEBPACK_IMPORTED_MODULE_0___default().models).Task ?? mongoose__WEBPACK_IMPORTED_MODULE_0___default().model('Task', taskSchema);\nconst Activity = (mongoose__WEBPACK_IMPORTED_MODULE_0___default().models).Activity ?? mongoose__WEBPACK_IMPORTED_MODULE_0___default().model('Activity', activitySchema);\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvbW9kZWxzLnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7OztBQUFnQztBQUVoQyw4RUFBOEU7QUFDOUUsK0VBQStFO0FBRS9FLE1BQU1DLGFBQWEsSUFBSUQsd0RBQWUsQ0FBQztJQUNyQ0csT0FBVTtRQUFFQyxNQUFNQztRQUFRQyxVQUFVO1FBQU1DLFFBQVE7SUFBSztJQUN2REMsVUFBVTtRQUFFSixNQUFNQztRQUFRQyxVQUFVO0lBQUs7SUFDekNHLE1BQVU7UUFBRUwsTUFBTUM7UUFBUUssTUFBTTtZQUFDO1lBQVM7U0FBUztRQUFFQyxTQUFTO0lBQVM7QUFDekU7QUFFQSxNQUFNQyxjQUFjLElBQUlaLHdEQUFlLENBQUM7SUFDdENhLE1BQVM7UUFBRVQsTUFBTUM7UUFBUUMsVUFBVTtJQUFLO0lBQ3hDUSxTQUFTO1FBQUVWLE1BQU07WUFBQ0M7U0FBTztRQUFFTSxTQUFTO1lBQUM7WUFBUztZQUFlO1lBQVU7U0FBTztJQUFDO0FBQ2pGO0FBRUEsTUFBTUksYUFBYSxJQUFJZix3REFBZSxDQUFDO0lBQ3JDZ0IsT0FBYTtRQUFFWixNQUFNQztRQUFRQyxVQUFVO0lBQUs7SUFDNUNXLGFBQWE7UUFBRWIsTUFBTUM7UUFBUU0sU0FBUztJQUFHO0lBQ3pDTyxVQUFhO1FBQUVkLE1BQU1DO1FBQVFLLE1BQU07WUFBQztZQUFPO1lBQVU7U0FBTztRQUFFQyxTQUFTO0lBQVM7SUFDaEZRLFFBQWE7UUFBRWYsTUFBTUM7UUFBUU0sU0FBUztJQUFRO0lBQzlDUyxZQUFhO1FBQUVoQixNQUFNSix3REFBZSxDQUFDcUIsS0FBSyxDQUFDQyxRQUFRO1FBQUVDLEtBQUs7SUFBTztJQUNqRUMsU0FBYTtRQUFFcEIsTUFBTUosd0RBQWUsQ0FBQ3FCLEtBQUssQ0FBQ0MsUUFBUTtRQUFFQyxLQUFLO1FBQVNqQixVQUFVO0lBQUs7SUFDbEZtQixTQUFhO1FBQUVyQixNQUFNc0I7SUFBSztJQUMxQkMsVUFBVTtRQUFDO1lBQ1RDLE1BQVc7Z0JBQUV4QixNQUFNQztnQkFBUUMsVUFBVTtZQUFLO1lBQzFDdUIsUUFBVztnQkFBRXpCLE1BQU1KLHdEQUFlLENBQUNxQixLQUFLLENBQUNDLFFBQVE7Z0JBQUVDLEtBQUs7WUFBTztZQUMvRE8sV0FBVztnQkFBRTFCLE1BQU1zQjtnQkFBTWYsU0FBU2UsS0FBS0ssR0FBRztZQUFDO1FBQzdDO0tBQUU7QUFDSixHQUFHO0lBQUVDLFlBQVk7QUFBSztBQUV0QixNQUFNQyxpQkFBaUIsSUFBSWpDLHdEQUFlLENBQUM7SUFDekNrQyxRQUFXO1FBQUU5QixNQUFNSix3REFBZSxDQUFDcUIsS0FBSyxDQUFDQyxRQUFRO1FBQUVDLEtBQUs7UUFBUWpCLFVBQVU7SUFBSztJQUMvRTZCLFFBQVc7UUFBRS9CLE1BQU1DO1FBQVFDLFVBQVU7SUFBSztJQUMxQzhCLFNBQVc7UUFBRWhDLE1BQU1DO0lBQU87SUFDMUJ3QixRQUFXO1FBQUV6QixNQUFNSix3REFBZSxDQUFDcUIsS0FBSyxDQUFDQyxRQUFRO1FBQUVDLEtBQUs7UUFBUWpCLFVBQVU7SUFBSztJQUMvRXdCLFdBQVc7UUFBRTFCLE1BQU1zQjtRQUFNZixTQUFTZSxLQUFLSyxHQUFHO0lBQUM7QUFDN0M7QUFFTyxNQUFNTSxPQUFXckMsd0RBQWUsQ0FBQ3FDLElBQUksSUFBUXJDLHFEQUFjLENBQUMsUUFBWUMsWUFBWTtBQUNwRixNQUFNdUMsUUFBV3hDLHdEQUFlLENBQUN3QyxLQUFLLElBQU94QyxxREFBYyxDQUFDLFNBQVlZLGFBQWE7QUFDckYsTUFBTTZCLE9BQVd6Qyx3REFBZSxDQUFDeUMsSUFBSSxJQUFRekMscURBQWMsQ0FBQyxRQUFZZSxZQUFZO0FBQ3BGLE1BQU0yQixXQUFXMUMsd0RBQWUsQ0FBQzBDLFFBQVEsSUFBSTFDLHFEQUFjLENBQUMsWUFBWWlDLGdCQUFnQiIsInNvdXJjZXMiOlsiL2hvbWUvZ3VuZWV0LXNpbmdoL0RvY3VtZW50cy9maW5hbCBoYWkgYWIgYmFzL21lcmFuaXZhcy1rYW5iYW4tbmV4dC9saWIvbW9kZWxzLnRzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBtb25nb29zZSBmcm9tICdtb25nb29zZSc7XG5cbi8vIEd1YXJkIGFnYWluc3QgbW9kZWwgcmUtcmVnaXN0cmF0aW9uIGluIGhvdC1yZWxvYWQgLyBzZXJ2ZXJsZXNzIGVudmlyb25tZW50c1xuLy8gbW9uZ29vc2UubW9kZWxzIGNhY2hlcyBjb21waWxlZCBtb2RlbHM7IHdlIG9ubHkgY29tcGlsZSBpZiBub3QgYWxyZWFkeSBkb25lLlxuXG5jb25zdCB1c2VyU2NoZW1hID0gbmV3IG1vbmdvb3NlLlNjaGVtYSh7XG4gIGVtYWlsOiAgICB7IHR5cGU6IFN0cmluZywgcmVxdWlyZWQ6IHRydWUsIHVuaXF1ZTogdHJ1ZSB9LFxuICBwYXNzd29yZDogeyB0eXBlOiBTdHJpbmcsIHJlcXVpcmVkOiB0cnVlIH0sICAvLyBzdG9yZWQgYXMgYmNyeXB0IGhhc2hcbiAgcm9sZTogICAgIHsgdHlwZTogU3RyaW5nLCBlbnVtOiBbJ0FkbWluJywgJ01lbWJlciddLCBkZWZhdWx0OiAnTWVtYmVyJyB9LFxufSk7XG5cbmNvbnN0IGJvYXJkU2NoZW1hID0gbmV3IG1vbmdvb3NlLlNjaGVtYSh7XG4gIG5hbWU6ICAgIHsgdHlwZTogU3RyaW5nLCByZXF1aXJlZDogdHJ1ZSB9LFxuICBjb2x1bW5zOiB7IHR5cGU6IFtTdHJpbmddLCBkZWZhdWx0OiBbJ1RvIERvJywgJ0luIFByb2dyZXNzJywgJ1JldmlldycsICdEb25lJ10gfSxcbn0pO1xuXG5jb25zdCB0YXNrU2NoZW1hID0gbmV3IG1vbmdvb3NlLlNjaGVtYSh7XG4gIHRpdGxlOiAgICAgICB7IHR5cGU6IFN0cmluZywgcmVxdWlyZWQ6IHRydWUgfSxcbiAgZGVzY3JpcHRpb246IHsgdHlwZTogU3RyaW5nLCBkZWZhdWx0OiAnJyB9LFxuICBwcmlvcml0eTogICAgeyB0eXBlOiBTdHJpbmcsIGVudW06IFsnTG93JywgJ01lZGl1bScsICdIaWdoJ10sIGRlZmF1bHQ6ICdNZWRpdW0nIH0sXG4gIHN0YXR1czogICAgICB7IHR5cGU6IFN0cmluZywgZGVmYXVsdDogJ1RvIERvJyB9LFxuICBhc3NpZ25lZUlkOiAgeyB0eXBlOiBtb25nb29zZS5TY2hlbWEuVHlwZXMuT2JqZWN0SWQsIHJlZjogJ1VzZXInIH0sXG4gIGJvYXJkSWQ6ICAgICB7IHR5cGU6IG1vbmdvb3NlLlNjaGVtYS5UeXBlcy5PYmplY3RJZCwgcmVmOiAnQm9hcmQnLCByZXF1aXJlZDogdHJ1ZSB9LFxuICBkdWVEYXRlOiAgICAgeyB0eXBlOiBEYXRlIH0sXG4gIGNvbW1lbnRzOiBbe1xuICAgIHRleHQ6ICAgICAgeyB0eXBlOiBTdHJpbmcsIHJlcXVpcmVkOiB0cnVlIH0sXG4gICAgdXNlcklkOiAgICB7IHR5cGU6IG1vbmdvb3NlLlNjaGVtYS5UeXBlcy5PYmplY3RJZCwgcmVmOiAnVXNlcicgfSxcbiAgICBjcmVhdGVkQXQ6IHsgdHlwZTogRGF0ZSwgZGVmYXVsdDogRGF0ZS5ub3cgfSxcbiAgfV0sXG59LCB7IHRpbWVzdGFtcHM6IHRydWUgfSk7XG5cbmNvbnN0IGFjdGl2aXR5U2NoZW1hID0gbmV3IG1vbmdvb3NlLlNjaGVtYSh7XG4gIHRhc2tJZDogICAgeyB0eXBlOiBtb25nb29zZS5TY2hlbWEuVHlwZXMuT2JqZWN0SWQsIHJlZjogJ1Rhc2snLCByZXF1aXJlZDogdHJ1ZSB9LFxuICBhY3Rpb246ICAgIHsgdHlwZTogU3RyaW5nLCByZXF1aXJlZDogdHJ1ZSB9LFxuICBkZXRhaWxzOiAgIHsgdHlwZTogU3RyaW5nIH0sXG4gIHVzZXJJZDogICAgeyB0eXBlOiBtb25nb29zZS5TY2hlbWEuVHlwZXMuT2JqZWN0SWQsIHJlZjogJ1VzZXInLCByZXF1aXJlZDogdHJ1ZSB9LFxuICBjcmVhdGVkQXQ6IHsgdHlwZTogRGF0ZSwgZGVmYXVsdDogRGF0ZS5ub3cgfSxcbn0pO1xuXG5leHBvcnQgY29uc3QgVXNlciAgICAgPSBtb25nb29zZS5tb2RlbHMuVXNlciAgICAgPz8gbW9uZ29vc2UubW9kZWwoJ1VzZXInLCAgICAgdXNlclNjaGVtYSk7XG5leHBvcnQgY29uc3QgQm9hcmQgICAgPSBtb25nb29zZS5tb2RlbHMuQm9hcmQgICAgPz8gbW9uZ29vc2UubW9kZWwoJ0JvYXJkJywgICAgYm9hcmRTY2hlbWEpO1xuZXhwb3J0IGNvbnN0IFRhc2sgICAgID0gbW9uZ29vc2UubW9kZWxzLlRhc2sgICAgID8/IG1vbmdvb3NlLm1vZGVsKCdUYXNrJywgICAgIHRhc2tTY2hlbWEpO1xuZXhwb3J0IGNvbnN0IEFjdGl2aXR5ID0gbW9uZ29vc2UubW9kZWxzLkFjdGl2aXR5ID8/IG1vbmdvb3NlLm1vZGVsKCdBY3Rpdml0eScsIGFjdGl2aXR5U2NoZW1hKTtcbiJdLCJuYW1lcyI6WyJtb25nb29zZSIsInVzZXJTY2hlbWEiLCJTY2hlbWEiLCJlbWFpbCIsInR5cGUiLCJTdHJpbmciLCJyZXF1aXJlZCIsInVuaXF1ZSIsInBhc3N3b3JkIiwicm9sZSIsImVudW0iLCJkZWZhdWx0IiwiYm9hcmRTY2hlbWEiLCJuYW1lIiwiY29sdW1ucyIsInRhc2tTY2hlbWEiLCJ0aXRsZSIsImRlc2NyaXB0aW9uIiwicHJpb3JpdHkiLCJzdGF0dXMiLCJhc3NpZ25lZUlkIiwiVHlwZXMiLCJPYmplY3RJZCIsInJlZiIsImJvYXJkSWQiLCJkdWVEYXRlIiwiRGF0ZSIsImNvbW1lbnRzIiwidGV4dCIsInVzZXJJZCIsImNyZWF0ZWRBdCIsIm5vdyIsInRpbWVzdGFtcHMiLCJhY3Rpdml0eVNjaGVtYSIsInRhc2tJZCIsImFjdGlvbiIsImRldGFpbHMiLCJVc2VyIiwibW9kZWxzIiwibW9kZWwiLCJCb2FyZCIsIlRhc2siLCJBY3Rpdml0eSJdLCJpZ25vcmVMaXN0IjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./lib/models.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/semver","vendor-chunks/jsonwebtoken","vendor-chunks/lodash.includes","vendor-chunks/jws","vendor-chunks/lodash.once","vendor-chunks/jwa","vendor-chunks/lodash.isinteger","vendor-chunks/ecdsa-sig-formatter","vendor-chunks/lodash.isplainobject","vendor-chunks/ms","vendor-chunks/lodash.isstring","vendor-chunks/lodash.isnumber","vendor-chunks/lodash.isboolean","vendor-chunks/safe-buffer","vendor-chunks/buffer-equal-constant-time"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader/index.js?name=app%2Fapi%2Fboards%2Froute&page=%2Fapi%2Fboards%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fboards%2Froute.ts&appDir=%2Fhome%2Fguneet-singh%2FDocuments%2Ffinal%20hai%20ab%20bas%2Fmeranivas-kanban-next%2Fapp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=%2Fhome%2Fguneet-singh%2FDocuments%2Ffinal%20hai%20ab%20bas%2Fmeranivas-kanban-next&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();