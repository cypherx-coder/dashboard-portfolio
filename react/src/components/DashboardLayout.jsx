export default function DashboardLayout({
  mobileMenuAriaLabel,
  showMobileMenuAriaLabel = false,
  sidebarInnerHtml,
  mainInnerHtml,
}) {
  return (
    <>
      <button
        className="mobile-menu-toggle"
        id="mobileMenuToggle"
        aria-label={showMobileMenuAriaLabel ? mobileMenuAriaLabel : undefined}
      >
        <div className="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </button>

      <div className="sidebar-overlay" id="sidebarOverlay"></div>

      <div className="dashboard">
        <aside
          className="sidebar"
          id="sidebar"
          dangerouslySetInnerHTML={{ __html: sidebarInnerHtml }}
        ></aside>

        <main
          className="main-content"
          dangerouslySetInnerHTML={{ __html: mainInnerHtml }}
        ></main>
      </div>
    </>
  )
}
