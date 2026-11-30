<template>
   <h2>Correct</h2>
   <div class="box">
      <div class="box1">Box1</div>
      <div class="box2">Box2</div>
   </div>

   <h2>Incorrect</h2>

   <p class="my-5">A</p>
   <div class="box">
      <div class="box1"
         style="padding-left: 15px; padding-top: 15px; padding-bottom: 35px;">
         Box1
      </div>
      <div class="box2"
         style="margin-left: 0x; margin-top: 0px; position: relative; top: -40px">
         Box2
      </div>
   </div>

   <p class="my-5">B</p>
   <div class="box">
      <div class="box1" style="padding-left: 15px; padding-top: 15px;">Box1
      </div>
      <div class="box2"
         style="margin-left: 15px; margin-top: 5px; margin-bottom: 5px;">Box2
      </div>
   </div>

   <p class="my-5">C</p>
   <div class="box">
      <div class="box1"
         style="margin-left: 15px; padding-left: 15px; padding-top: 15px;">Box1
      </div>
      <div class="box2"
         style="margin-left: 15px; margin-top: 5px; margin-bottom: 5px;">Box2
      </div>
   </div>

   <p class="my-5">E</p>
   <div class="box">
      <div class="box1"
         style="margin-left: 10px; margin-top: 10px; padding: 0px;">Box1
      </div>
      <div class="box2"
         style="padding-left: 15px; padding-top: 10px; margin: 0px">Box2
      </div>
   </div>


</template>
<style scoped>
.box {
   border: 5px solid black;
   width: 120px;
   height: 120px;
}

.box1 {
   border: 5px dotted gray;
   padding-left: 15px;
   padding-top: 15px;
}

.box2 {
   border: 5px dashed gray;
   margin-left: 15px;
   margin-top: 15px;
}
</style>
