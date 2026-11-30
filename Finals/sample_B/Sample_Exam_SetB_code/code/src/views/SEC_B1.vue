<style scoped>

/* TODO */
/* Selects the destination card */
.destination {
  display: grid;
  grid-template-columns: 45% 1fr;
  gap: 20px;
  border: 1px solid #ddd;
  
}


/* Selects the image inside the hero-image container */
.hero-image img {
  display: block;
  width: 100%;
  height: 250px;
}

/* Makes hero-image the positioning reference for the badge */
.hero-image {
  position: relative;
}
/* Selects the badge */
.badge {
  position: absolute;
  top: 0; right: 0;
  color: white;
  background-color: black;
}

/* Removes list bullets */
.facts {
  list-style-type: none;
}

/* Selects the booking button */
.book-button {
  padding: 10px 16px;
  color: white;
  background-color: blue;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

/* Changes the button colour when the mouse is over it */
.book-button:hover {
  background-color: green;
}

</style>

<template>

  <section class="destination">

    <div class="hero-image">
      <img src="/mountain.jpg" alt="Mountain landscape">
      <span class="badge">Featured</span>
    </div>

    <div class="details">
      <h1>Swiss Alps</h1>
      <p class="description">
        Explore beautiful mountain views, hiking trails and peaceful villages.
      </p>

      <ul class="facts">
        <li>Best time: June to September</li>
        <li>Average rating: 4.8 / 5</li>
        <li>Difficulty: Moderate</li>
      </ul>

      <button class="book-button">Plan My Visit</button>
    </div>

  </section>

</template>