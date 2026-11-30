<template>

    <div class="dashboard">

        <header class="dashboard-header">
            <h1>Travel Planner</h1>
            <span>My 2026 Trips</span>
        </header>

        <aside class="dashboard-sidebar">
            <h2>Trip Categories</h2>
            <a href="#">Beach</a>
            <a href="#">Mountains</a>
            <a href="#">Cities</a>
        </aside>

        <main class="dashboard-main">

            <h2>Saved Destinations</h2>

            <section class="trip-list">
                <article class="trip-card">
                    <h3>Kyoto</h3>
                    <p>Culture and history</p>
                </article>

                <article class="trip-card">
                    <h3>Queenstown</h3>
                    <p>Adventure and nature</p>
                </article>

                <article class="trip-card">
                    <h3>Barcelona</h3>
                    <p>Food, art and architecture</p>
                </article>
            </section>

        </main>
    </div>

</template>

<style scoped>
a {
    margin-left: 5px;
}

.dashboard {
    /* TODO 1: Style .dashboard as a grid container. */
    display: grid;
    grid-template-columns: 220px 1fr;
    grid-template-rows: auto 1fr;
    grid-template-areas:
        "header header"
        "sidebar main";
    gap: 12px;
    
}

.dashboard-header {
    grid-area: header;
    /* TODO 2: Style .dashboard-header as a Flexbox container. */
    display: flex;
    justify-content: space-between;
    border-bottom: 1px solid black;
}

.dashboard-sidebar { grid-area: sidebar; }
.dashboard-main { grid-area: main;  background-color: grey;}
.dashboard-footer { grid-area: footer; }

.trip-list {
    /* TODO 3: Style .trip-list as a three-column grid. */
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
}
</style>