<script setup>
import { ref, computed } from 'vue'

const fullname = ref("");
const selectedSchool = ref("")
const errors = ref([])

const schools = ["SCIS", "SOSS", "SOL"]

const modulesBySchool = {
  SCIS: ["IS211", "IS213", "IS214", "IS215", "IS216"],
  SOSS: ["SOCG220", "SOCG225", "SOCG227"],
  SOL: ["LAW201", "LAW202", "LAW203", "LAW205"]
}

// Store selected modules (top 2)
const favMods = ref([])

// Clear module selection when school changes
function clearFavMods() {
  favMods.value = []
}

const modulesForSelectedSchool = computed(() => {

   // TODO 1: computed property to get modules for selected school (Requirement 1)
   return modulesBySchool[selectedSchool.value]

})


function validateAndSubmit() {
  const msgs = []

  if (!fullname.value) {
    msgs.push("Enter full name.")
  }

  if (!selectedSchool.value) {
    msgs.push("Select school.")
  } else {
    if (favMods.value.length !== 2) {
      msgs.push("Select top 2 favourite modules.")
    }
  }

  errors.value = msgs

  if (errors.value.length) return

  alert(
    `${fullname.value}'s favourite ${selectedSchool.value} modules are 
                                               ${favMods.value.join(", ")}`
  )
}

</script>

<template>
  <form @submit.prevent="validateAndSubmit">

    <div>
      Full name
      <!-- TODO 2: Modify input field below (Requirement 2)  -->
      <input type="text" v-model="fullname" />
    </div>
    <br>
    <div>
      School
      <!-- TODO 3: Modify select/option elements below (Requirement 3) -->
      <select @change="clearFavMods" v-model="selectedSchool">
        <option value="">-- Please select --</option>
        <option v-for="school in schools">{{school}}</option>
      </select>
    </div>
    <br>


    <!-- Show modules only after a school is selected -->
    Top 2 favourite modules
    <!-- TODO 4: Modify template code below (Requirement 4)-->
    <span v-if="selectedSchool">
      <label v-for="module in modulesForSelectedSchool">
        <input type="checkbox" :value="module" v-model="favMods" />
       {{module}}
      </label>
    </span>

    <div><button type="submit" id="submitBtn">Submit</button></div>

    <!-- TODO 5: display the error(s) if any (Requirement 5)-->
    <p class="error" v-for="error in errors">{{ error }}</p>

  </form>
</template>

<style scoped>
.error {
  color: red;
  padding: 0; margin: 0;
}
label {
    margin: 0 5px;
}
</style>
