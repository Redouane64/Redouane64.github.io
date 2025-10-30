import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { ServerRouter, UNSAFE_withComponentProps, Outlet, UNSAFE_withErrorBoundaryProps, isRouteErrorResponse, Meta, Links, ScrollRestoration, Scripts } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
const streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
  return new Promise((resolve, reject) => {
    let shellRendered = false;
    let userAgent = request.headers.get("user-agent");
    let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
    let timeoutId = setTimeout(
      () => abort(),
      streamTimeout + 1e3
    );
    const { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsx(ServerRouter, { context: routerContext, url: request.url }),
      {
        [readyOption]() {
          shellRendered = true;
          const body = new PassThrough({
            final(callback) {
              clearTimeout(timeoutId);
              timeoutId = void 0;
              callback();
            }
          });
          const stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html");
          pipe(body);
          resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          );
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500;
          if (shellRendered) {
            console.error(error);
          }
        }
      }
    );
  });
}
const entryServer = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: handleRequest,
  streamTimeout
}, Symbol.toStringTag, { value: "Module" }));
const links = () => [{
  rel: "preconnect",
  href: "https://fonts.googleapis.com"
}, {
  rel: "preconnect",
  href: "https://fonts.gstatic.com",
  crossOrigin: "anonymous"
}, {
  rel: "stylesheet",
  href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
}];
function Layout({
  children
}) {
  return /* @__PURE__ */ jsxs("html", {
    lang: "en",
    children: [/* @__PURE__ */ jsxs("head", {
      children: [/* @__PURE__ */ jsx("meta", {
        charSet: "utf-8"
      }), /* @__PURE__ */ jsx("meta", {
        name: "viewport",
        content: "width=device-width, initial-scale=1"
      }), /* @__PURE__ */ jsx("script", {
        src: "https://analytics.ahrefs.com/analytics.js",
        "data-key": "Lv2K/3XoJw+Y43Av0qKrxQ",
        async: true
      }), /* @__PURE__ */ jsx(Meta, {}), /* @__PURE__ */ jsx(Links, {})]
    }), /* @__PURE__ */ jsxs("body", {
      children: [children, /* @__PURE__ */ jsx(ScrollRestoration, {}), /* @__PURE__ */ jsx(Scripts, {})]
    })]
  });
}
const root = UNSAFE_withComponentProps(function App() {
  return /* @__PURE__ */ jsx(Outlet, {});
});
const ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary2({
  error
}) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack;
  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details = error.status === 404 ? "The requested page could not be found." : error.statusText || details;
  }
  return /* @__PURE__ */ jsxs("main", {
    className: "pt-16 p-4 container mx-auto",
    children: [/* @__PURE__ */ jsx("h1", {
      children: message
    }), /* @__PURE__ */ jsx("p", {
      children: details
    }), stack]
  });
});
const route0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  ErrorBoundary,
  Layout,
  default: root,
  links
}, Symbol.toStringTag, { value: "Module" }));
function About() {
  const technologies = [
    "NodeJS",
    ".NET",
    "ASP.NET",
    "NestJS",
    "Typescript",
    "Javascript",
    "C#",
    "ExpressJS",
    "TypeORM",
    "EntityFramework",
    "GraphQL",
    "REST-ful API",
    "PostgreSQL",
    "SQL Server",
    "SQL",
    "MySQL",
    "MongoDB",
    "RabbitMQ",
    "Kafka",
    "Redis",
    "BullMQ",
    "Debezium",
    "CDC",
    "ETL",
    "AWS",
    "Kubernetes",
    "Docker",
    "Docker Compose",
    "C/C++"
  ];
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs("section", { children: [
    /* @__PURE__ */ jsxs("article", { className: "bio", children: [
      /* @__PURE__ */ jsx("h3", { children: "About Me" }),
      /* @__PURE__ */ jsxs("p", { children: [
        "Hello, I’m Redhouane ",
        /* @__PURE__ */ jsx("span", { children: "(/rə-ˈdwɑːn/)" }),
        ". I’m a software engineer specialized in Back-end development. My work focuses on crafting reliable, scalable software systems that solve real-world problems. I enjoy learning new technologies, refining my skills, and contributing to meaningful projects. Outside of work, I’m always curious about exploring new ideas and improving my approach to software development."
      ] })
    ] }),
    /* @__PURE__ */ jsxs("article", { children: [
      /* @__PURE__ */ jsx("h3", { children: "Technologies" }),
      /* @__PURE__ */ jsx("p", { className: "tech-list", children: technologies.map((tech, index) => /* @__PURE__ */ jsx("span", { children: tech }, index)) })
    ] })
  ] }) });
}
function Header() {
  return /* @__PURE__ */ jsxs("header", { children: [
    /* @__PURE__ */ jsxs("div", { className: "title", children: [
      /* @__PURE__ */ jsx("h1", { children: "Redhouane Sobaihi" }),
      /* @__PURE__ */ jsx("i", { children: "Back-End Software Developer" })
    ] }),
    /* @__PURE__ */ jsx("img", { className: "photo", src: "/me.webp", alt: "Redouane's photo" })
  ] });
}
const projects = {
  "Socket.IO .NET Client": { "enabled": false, "description": "An attempt for fun to implement Socket.IO protocol using .NET", "url": "https://github.com/Redouane64/SocketIO.NET.Client" }
};
function Project({ name, description, url }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: "project-header", children: [
      /* @__PURE__ */ jsx("h4", { children: name }),
      /* @__PURE__ */ jsx("a", { href: url, children: "View Project" })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "project-description", children: description })
  ] });
}
function ListProjects() {
  const list = Object.entries(projects).filter(
    ([_, details]) => details.enabled
  );
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("section", { children: list.length > 0 && /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("h3", { children: "Projects" }),
    /* @__PURE__ */ jsx("div", { children: list.map(([name, details]) => /* @__PURE__ */ jsx(
      Project,
      {
        name,
        description: details.description,
        url: details.url
      },
      name
    )) })
  ] }) }) });
}
function Social() {
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx("section", { children: /* @__PURE__ */ jsxs("ul", { className: "social", children: [
    /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: "https://github.com/Redouane64", target: "_blank", children: [
      /* @__PURE__ */ jsx("img", { className: "icon", src: "/github.svg" }),
      "github/Redouane64"
    ] }) }),
    /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
      "a",
      {
        href: "https://stackoverflow.com/users/1690931/redouane",
        target: "_blank",
        children: [
          /* @__PURE__ */ jsx("img", { className: "icon", src: "/stack-overflow.svg" }),
          "stackoverflow/redouane"
        ]
      }
    ) }),
    /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
      "a",
      {
        href: "https://www.linkedin.com/in/redouane-s-6b7762281/",
        target: "_blank",
        children: [
          /* @__PURE__ */ jsx("img", { className: "icon", src: "/linkedin.svg" }),
          "@redouane"
        ]
      }
    ) }),
    /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: "mailto:redouane.sobaihi0@gmail.com", target: "_blank", children: [
      /* @__PURE__ */ jsx("img", { className: "icon", src: "/email.svg" }),
      "redouane.sobaihi0@gmail.com"
    ] }) })
  ] }) }) });
}
function meta({}) {
  return [{
    title: "Welcome to Redouane Site"
  }, {
    name: "description",
    content: "Welcome to Redhouane S. website"
  }];
}
const home = UNSAFE_withComponentProps(function App2() {
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [/* @__PURE__ */ jsx(Header, {}), /* @__PURE__ */ jsxs("main", {
      children: [/* @__PURE__ */ jsx(Social, {}), /* @__PURE__ */ jsx(About, {}), /* @__PURE__ */ jsx(ListProjects, {})]
    })]
  });
});
const route1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: home,
  meta
}, Symbol.toStringTag, { value: "Module" }));
const serverManifest = { "entry": { "module": "/assets/entry.client-BwxNzArz.js", "imports": ["/assets/chunk-UIGDSWPH-DcDWgLby.js"], "css": [] }, "routes": { "root": { "id": "root", "parentId": void 0, "path": "", "index": void 0, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": true, "module": "/assets/root-ChCOgcGy.js", "imports": ["/assets/chunk-UIGDSWPH-DcDWgLby.js"], "css": ["/assets/root-FalZkYCe.css"], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 }, "routes/home": { "id": "routes/home", "parentId": "root", "path": void 0, "index": true, "caseSensitive": void 0, "hasAction": false, "hasLoader": false, "hasClientAction": false, "hasClientLoader": false, "hasClientMiddleware": false, "hasErrorBoundary": false, "module": "/assets/home-C2Cesa8T.js", "imports": ["/assets/chunk-UIGDSWPH-DcDWgLby.js"], "css": [], "clientActionModule": void 0, "clientLoaderModule": void 0, "clientMiddlewareModule": void 0, "hydrateFallbackModule": void 0 } }, "url": "/assets/manifest-41dedc09.js", "version": "41dedc09", "sri": void 0 };
const assetsBuildDirectory = "build/client";
const basename = "/";
const future = { "v8_middleware": false, "unstable_optimizeDeps": false, "unstable_splitRouteModules": false, "unstable_subResourceIntegrity": false, "unstable_viteEnvironmentApi": false };
const ssr = true;
const isSpaMode = false;
const prerender = [];
const routeDiscovery = { "mode": "lazy", "manifestPath": "/__manifest" };
const publicPath = "/";
const entry = { module: entryServer };
const routes = {
  "root": {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: route0
  },
  "routes/home": {
    id: "routes/home",
    parentId: "root",
    path: void 0,
    index: true,
    caseSensitive: void 0,
    module: route1
  }
};
export {
  serverManifest as assets,
  assetsBuildDirectory,
  basename,
  entry,
  future,
  isSpaMode,
  prerender,
  publicPath,
  routeDiscovery,
  routes,
  ssr
};
