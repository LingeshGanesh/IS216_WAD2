<style scoped>
/* TODO */

/* Selects every <a> (link) element that is inside a <nav> element. */
nav a {
   /* Sets the link’s background color to light gray. */
   background-color: lightgray;

   /* Makes the link behave sit next to other elements on the same line AND accept width/height. */
   display: inline-block;
   /* Makes each link 80 pixels wide. */
   width: 80px;

   /* Adds 5 pixels of space between the cell’s top/bottom borders and its content (makes text not touch the top/bottom border). Leave the horizontal spacing untouched. */
   padding-top: 5px;
   padding-bottom: 5px;

   /* Removes the default underline from the link text. */
   text-decoration: none;

   /* Centers the link text horizontally */
   text-align: center;
}

/* Selects the table element with id "events"*/
#events {
   /* Collapses adjacent cell borders into a single border instead of double borders. */
   border-collapse: collapse;
}

/* Selects all <th> (table header cells) and <td> (table data cells) that are inside the element with id "events". */
#events th,
#events td {
   /* Give each cell a 1-pixel solid black border. */
   border: 1px solid black;

   /* Adds 10 pixels of space between the cell’s 4 borders and its content (makes text not touch the border). */
   padding: 10px;
}
</style>

<template>
   <nav>
      <a href="#">Home</a>
      <a href="#">Comp</a>
      <a href="#">Comm</a>
   </nav>

   <h1>Computing Seminars</h1>
   <table id="events">
      <thead>
         <tr>
            <th>Date</th>
            <th>Duration</th>
            <th>Event</th>
         </tr>
      </thead>
      <tbody>
         <tr>
            <td>20 Sep</td>
            <td>1 hour</td>
            <td>Axios</td>
         </tr>
         <tr>
            <td>1 Oct</td>
            <td>2 hours</td>
            <td>CSS</td>
         </tr>
         <tr>
            <td>4 Oct</td>
            <td>8 hours</td>
            <td>Vue.js</td>
         </tr>
      </tbody>
   </table>
</template>