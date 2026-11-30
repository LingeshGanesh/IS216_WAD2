<template>
  <h2>Correct</h2>
  <main>
    <div class="container-fluid">
      <div class="row">
        <div class="col col-sm-2 col-md-4 order-last order-md-first">Alpha</div>
        <div class="col-6">Bravo</div>
        <div class="col col-md-2">Charlie</div>
      </div>
      <div class="row mt-1">
        <div class="col col-sm-4 d-none d-md-block">Delta</div>
        <div class="col col-md-8">Echo</div>
      </div>
    </div>
  </main>

  <hr />

  <h2>Incorrect</h2>
  <main>
    <div class="container-fluid">
      <div class="row">
        <div class="col col-md-4 order-sm-last order-md-first">Alpha</div>
        <div class="col">Bravo</div>
        <div class="col col-md-2">Charlie</div>
      </div>
      <div class="row mt-1">
        <div class="col col-sm-4 d-sm-none">Delta</div>
        <div class="col">Echo</div>
      </div>
    </div>
  </main>
</template>

<style scoped>
main {
  padding: 10px;
}

div {
  border: 1px solid black;
}
</style>
