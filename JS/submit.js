document.addEventListener("DOMContentLoaded", function () {
    const submitList = [
        {
            code: "000000",
            studentName: "DELA CRUZ, JUAN",
            final: "",
            grdType: "NEW",
            yearLvl: "2",
            acadStatus: "REGULAR",
            yearofEntry: "2022",
            entryyearLvl: "1"
        }
    ]
    const submitData = document.getElementById("submitList")
    submitData.classList.add("mx-auto")

    const submitTableHeader = document.createElement("thead")
    submitTableHeader.innerHTML = `
        <tr class="bg-grey-200">
            <th class="border px-4 py-2">CODE</th>
            <th class="border px-4 py-2">STUDENT NAME</th>
            <th class="border px-4 py-2">FINAL</th>
            <th class="border px-4 py-2">GRD. TYPE</th>
            <th class="border px-4 py-2">YEAR LVL</th>
            <th class="border px-4 py-2">ACAD. STATUS</th>
            <th class="border px-4 py-2">YEAR OF ENTRY</th>
            <th class="border px-4 py-2">ENTRY YEAR LEVEL</th>
        </tr>
    `
    submitData.appendChild(submitTableHeader)

    const selectedGrades = {};
    const GRADES = ["A", "B+", "B", "C+", "C", "D", "F", "FD", "WP"]

    for (let submit of submitList) {
        const newRow = submitData.insertRow()
        newRow.innerHTML = `
            <td class="border px-4 py-2">${submit.code}</td>
            <td class="border px-4 py-2 text-center">${submit.studentName}</td>
            <td class="border px-4 py-2 text-center">
                <div class="relative">
                    <strong class="selected-grade"></strong>
                    <button type="button" class="grade-button cursor-pointer" aria-expanded="false" aria-label="Choose final grade for ${submit.studentName}">⌄</button>
                    <ul class="grade-list hidden absolute bg-white border border-gray-300 mt-1 py-1 rounded w-20">
                        ${GRADES.map(grade => `<li><button type="button" class="grade-item cursor-pointer w-full">${grade}</button></li>`).join('')}
                    </ul>
                </div>
            </td>
            <td class="border px-4 py-2 text-center grdType">${submit.grdType}</td>
            <td class="border px-4 py-2 text-center">${submit.yearLvl}</td>
            <td class="border px-4 py-2 text-center">${submit.acadStatus}</td>
            <td class="border px-4 py-2 text-center">${submit.yearofEntry}</td>
            <td class="border px-4 py-2 text-center">${submit.entryyearLvl}</td>
        `
        selectedGrades[submit.code] = null;
    }

    submitData.addEventListener("click", function (event) {
        const gradeButton = event.target.closest(".grade-button")
        if (gradeButton) {
            const gradeList = gradeButton.nextElementSibling
            const opening = gradeList.classList.contains("hidden")
            gradeList.classList.toggle("hidden", !opening)
            gradeButton.setAttribute("aria-expanded", String(opening))
            if (opening) gradeList.querySelector(".grade-item").focus()
            return
        }

        const gradeItem = event.target.closest(".grade-item")
        if (!gradeItem) return

        const selectedGrade = gradeItem.textContent
        const parentRow = gradeItem.closest("tr")
        const code = parentRow.cells[0].textContent
        const picker = gradeItem.closest(".relative")
        const button = picker.querySelector(".grade-button")

        if (selectedGrades[code] !== selectedGrade) {
            picker.querySelector(".selected-grade").textContent = selectedGrade
            selectedGrades[code] = selectedGrade
            button.textContent = "Change Grade"
            button.setAttribute("aria-label", `Change Grade (now ${selectedGrade})`)
            localStorage.setItem('submittedGrade', selectedGrade)
            parentRow.cells[2].classList.toggle("text-red-500", isRedGrade(selectedGrade))
        }
        picker.querySelector(".grade-list").classList.add("hidden")
        button.setAttribute("aria-expanded", "false")
        button.focus()
    })

    function isRedGrade(grade) {
        const redGrades = ["F", "FD", "WP"]
        return redGrades.includes(grade)
    }
})