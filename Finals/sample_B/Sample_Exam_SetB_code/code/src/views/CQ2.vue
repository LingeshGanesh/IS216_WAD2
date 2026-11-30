<template>
<div class="outer">
   alpha
   <aside class="inner">
      beta
      <div class="inner">
         charlie
      </div>
   </aside>
   <div class="inner">
      delta
   </div>
</div>
</template>

<style scoped>
/* CORRECT */

div>div.inner {
   font-weight: bold;
} 


/* WRONG */
/* 
.outer>.inner {
   font-weight: bold;
}

.outer .inner {
   font-weight: bold;
} 

.outer,.inner {
   font-weight: bold;
}

div>div {
   font-weight: bold;
}
*/
</style>