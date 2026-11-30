<template>

   Correct
   <br>
   <br>
   <div class='container-fluid'>
      <div class='row'>
         <div class='border border-dark col col-md-4'>
            A
         </div>
         <div class='border border-dark col-5 order-md-1'>
            B
         </div>
         <div class='border border-dark col col-md-5 order-md-0'>
            C
         </div>
      </div>
   </div>

   <br><br>
   Wrong
   <br>
   <br>
   <div class='container-fluid'>
      <div class='row'>
         <div class='border border-dark col-12 col-md-4'>
            A
         </div>
         <div class='border border-dark col-5 col-md'>
            B
         </div>
         <div class='border border-dark col-12 col-md-5 order-md-2'>
            C
         </div>
      </div>
   </div>
<br>
Wrong too
<br>
<br>
   <div class='container-fluid'>
      <div class='row'>
         <div class='border border-dark col col-md-4 order-2'>
            A
         </div>
         <div class='border border-dark col-5 order-md-1'>
            B
         </div>
         <div class='border border-dark col col-md-5 order-md-0'>
            C
         </div>
      </div>
   </div>
</template>