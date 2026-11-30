<template>
   <!-- None  <576px, sm  ≥576px, md  ≥768px, lg  ≥992px, xl  ≥1200px, xxl  ≥1400px -->
   <div class='container-fluid'>
      <div class='row row-cols-3'>
         <div class='col'>
            <h3>A. correct</h3>
            <div class="grid-container">
               <div class="grid-item-a">A</div>
               <div class="grid-item-b">B</div>
               <div class="grid-item-c">C</div>
            </div>
         </div> <!-- col -->
         <div class='col'>
            <h3>B. correct</h3>
            <div class="b-grid-container">
               <div class="b-grid-item-a">A</div>
               <div class="b-grid-item-b">B</div>
               <div class="b-grid-item-c">C</div>
            </div>

         </div> <!-- col -->

         <div class='col'>
            <h3>C. correct</h3>
            <div class="c-grid-container">
               <div class="c-grid-item-a">A</div>
               <div class="c-grid-item-b">B</div>
               <div class="c-grid-item-c">C</div>
            </div>
         </div> <!-- col -->

         <div class='col'>
            <h3>D. correct</h3>
            <div class="d-grid-container">
               <div class="d-grid-item-a">A</div>
               <div class="d-grid-item-b">B</div>
               <div class="d-grid-item-c">C</div>
            </div>
         </div> <!-- col -->


      </div> <!-- row -->

   </div> <!-- container -->

</template>

<style scoped>
div.col>div>div {
   border: 1px solid black;
   padding-left: 5px;
}

/* Option A */
.grid-container {
   display: grid;
   grid-template:
      "a a c" 30px
      "b b c" 30px
      / 30px 30px 30px;
}

.grid-item-a {
   grid-area: a;
}

.grid-item-b {
   grid-area: b;
}

.grid-item-c {
   grid-area: c;
}


/* option B */
.b-grid-container {
   display: grid;
   grid-template-areas:
      "a a c"
      "b b c";
   grid-template-rows: 30px 30px;
   grid-template-columns: 30px 30px 30px;
}

.b-grid-item-a {
   grid-area: a;
}

.b-grid-item-b {
   grid-area: b;
}

.b-grid-item-c {
   grid-area: c;
}


/* option C  */
.c-grid-container {
   display: grid;
   grid-template-rows: 30px 30px;
   grid-template-columns: 30px 30px 30px ;
}

.c-grid-item-a {
   grid-row: 1;
   grid-column: 1 / 3;
}

.c-grid-item-b {
   grid-row: 2;
   grid-column: 1 / 3;
}

.c-grid-item-c {
   grid-row: 1 / 4;
   grid-column: 3;
}


/* option D  */
.d-grid-container {
   display: grid;
   grid-template-rows: repeat(2, 30px);
   grid-template-columns: repeat(3, 30px);
}

.d-grid-item-a {
   grid-row: 1;
   grid-column: 1 / span 2;
}

.d-grid-item-b {
   grid-row: 2;
   grid-column: 1 / span 2;
}

.d-grid-item-c {
   grid-row: 1 / span 2;
   grid-column: 3;
}



</style>
