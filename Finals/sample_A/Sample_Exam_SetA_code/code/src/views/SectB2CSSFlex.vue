<template>
   <section class="features m-5">
      <article class="card">Card 1</article>
      <article class="card">Card 2 (this one is longer)</article>
      <article class="card">Card 3</article>
      <article class="card">Card 4</article>
   </section>
</template>

<style scoped>
.features {
   border: 2px solid #333;
   padding: 12px;

/* TODO 1: Make this a flex container. */
display: flex;

/* TODO 2: Arrange items in a row and allow wrapping. */
flex-direction: row;
flex-wrap: wrap;
/* or flex-flow: row wrap; */

/* TODO 3: Horizontally distribute cards with space between on each row. */
justify-content: space-between;

/* TODO 4: Vertically align cards to the top of the row (cross-axis). */
align-items: flex-start;
}


.card {
   border: 1px solid #888;
   padding: 16px;
   background: #f6f6f6;


   /* 3 per row on wide screens (approx). You can adjust the % if needed. */
   flex-basis: 32%;

   /* allow cards to expand to fill remaining space but still wrap */
   flex-grow: 1;
}
</style>