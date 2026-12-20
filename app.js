
const buttons = document.querySelectorAll(".toggle button");
const prices = document.querySelectorAll(".price");
const periods = document.querySelectorAll(".period");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        buttons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const period = button.dataset.period;

        prices.forEach(price => {
            price.textContent =
                "₹" + price.dataset[period];
        });

        periods.forEach(label => {
            label.textContent =
                period === "monthly"
                ? "per month"
                : "per year";
        });
    });
});
