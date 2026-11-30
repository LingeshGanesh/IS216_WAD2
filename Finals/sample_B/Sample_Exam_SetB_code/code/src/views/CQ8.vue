<template>
<header>
   Keith Shar Shim Ngee
   <form>
      <select>
         <option>Please select</option>
      </select>
      <button>Move</button>
   </form>
</header>
</template>

<style scoped>
/* CORRECT */
header { display: flex; justify-content: space-between; }

/* header { display: flex; }
form { margin-left: auto; } */


/* WRONG */

/* header { display: flex; align-items: space-between; } */

/* form { display: flex; justify-content: space-between; } */

/* form { display: flex; margin-left: auto; } */

</style>