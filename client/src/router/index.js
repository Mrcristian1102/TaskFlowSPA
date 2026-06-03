import { getSession } from "../services/authService.js";
import { homePage, homeInit } from "../views/home.js";
import { loginPage, loginInit } from "../views/login.js";
import { dashboardPage, dashboardInit } from "../views/dashboard.js";
import { tasksPage, tasksInit } from "../views/tasks.js";
import { profilePage, profileInit } from "../views/profile.js";
import { adminPage, adminInit } from "../views/admin.js";
import { notFoundPage } from "../views/notFound.js";
import { taskFormPage, taskFormInit } from "../views/task-form.js";
import { renderNav, attachNavActions } from "../components/nav.js";
import { registerPage, registerInit } from "../views/register.js";

const routes = {
  "/": { render: homePage, init: homeInit },
  "/home": { render: homePage, init: homeInit },
  "/login": { render: loginPage, init: loginInit },
  "/dashboard": { render: dashboardPage, init: dashboardInit },
  "/tasks": { render: tasksPage, init: tasksInit },
  "/profile": { render: profilePage, init: profileInit },
  "/admin": { render: adminPage, init: adminInit },
  "/tasks/form": { render: taskFormPage, init: taskFormInit },
  "/register": { render: registerPage, init: registerInit },
};

const protectedRoutes = ["/dashboard", "/tasks", "/profile", "/admin", "/tasks/form"];
const adminRoutes = ["/admin"];

function getApp() {
  return document.querySelector("#app");
}

function getPath() {
  return new URL(window.location.href).pathname;
}

export function navigateTo(url) {
  history.pushState(null, null, url);
  renderRoute();
}

export function initRouter() {
  document.body.addEventListener("click", handleLinkClick);
  window.addEventListener("popstate", renderRoute);
  renderRoute();
}

function handleLinkClick(event) {
  const link = event.target.closest("[data-link]");
  if (!link) return;
  event.preventDefault();
  const href = link.getAttribute("href");
  if (href) navigateTo(href);
}

function renderRoute() {
  const path = getPath();
  const session = getSession();
  const app = getApp();
  if (!app) return;

  const route = routes[path];
  const isProtected = protectedRoutes.includes(path);
  const isAdminArea = adminRoutes.includes(path);

  if (isProtected && !session) {
    history.replaceState(null, null, "/login");
    app.innerHTML = renderNav(null) + loginPage();
    loginInit();
    attachNavActions();
    return;
  }

  if (isAdminArea && session?.role !== "ADMIN") {
    history.replaceState(null, null, "/dashboard");
    app.innerHTML = renderNav(session) + dashboardPage(session);
    dashboardInit(session);
    attachNavActions();
    return;
  }

  if (!route) {
    app.innerHTML = renderNav(session) + notFoundPage();
    attachNavActions();
    return;
  }

  app.innerHTML = renderNav(session) + route.render(session);
  route.init(session);
  attachNavActions();
}
