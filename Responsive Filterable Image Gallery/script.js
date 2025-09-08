document.addEventListener("DOMContentLoaded", () => {
  // Get all filter buttons and product items
  const filterLinks = document.querySelectorAll(".filter a");
  const productItems = document.querySelectorAll(".headphone-col");

  // Add click event listeners to filter buttons
  filterLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault(); // Prevent default link behavior

      // Remove 'active' class from all filter links
      filterLinks.forEach((link) => link.classList.remove("active"));

      // Add 'active' class to the clicked link
      link.classList.add("active");

      // Get the category to filter
      const filterCategory = link.getAttribute("onclick").match(/'(.*?)'/)[1];

      // Show/hide products based on the selected filter
      productItems.forEach((item) => {
        const itemCategory = item.getAttribute("data-category");
        if (filterCategory === "all" || filterCategory === itemCategory) {
          item.style.display = "block"; // Show matching items
        } else {
          item.style.display = "none"; // Hide non-matching items
        }
      });
    });
  });

  // Trigger 'All Filters' click by default
  const allFilterLink = document.querySelector('.filter a[onclick*="all"]');
  if (allFilterLink) {
    allFilterLink.click();
  }
});
