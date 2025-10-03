const input_column = document.getElementById("input_column")
const input_entries = document.getElementById("input_entries")
const input_header_styles = document.getElementById("input_header_styles")
const input_container_styles = document.getElementById("input_container_styles")
const input_entry_styles = document.getElementById("input_entry_styles")

const output = document.getElementById("output")
const testsection = document.getElementById("testsection")

const formatText = () => {
    const input_column_text = input_column.value
    const input_entries_text = input_entries.value
    
    const column_split = input_column_text.split(/ \| /)
    const output_headers = column_split.map((header) => {
        return `<span style="${input_header_styles.value}">${header}</span>`
    })
    
    let output_entries_rows = input_entries_text.split(/\n/)
    
    const output_entries = output_entries_rows.map((row) => {
        const row_array = row.split(/ \| /)
        
        let result = [];
        for (let i = 0; i < output_headers.length; i++) {
            result.push(row_array[i] ? `<span style="${input_entry_styles.value}">${row_array[i]}</span>` : `<span></span>`)
        }
        
        return result.join("")
    })
    
    const new_input_container_styles = input_container_styles.value
    
    const output_container = `<div style="display:inline-grid;grid-template-columns:repeat(${output_headers.length - 1}, auto) auto;${input_container_styles.value}">${output_headers.join("")}${output_entries.join("")}</div>`
    
    output.value = output_container
    testsection.innerHTML = output_container
}

input_container_styles.value = `gap:1rem;white-space:nowrap;`
input_header_styles.value=`font-weight:bold`
input_column.value = `Column1 | Column2`
input_entries.value = `A1 | A2\nB1 | B2`
formatText()
input_column.addEventListener("input", formatText)
input_entries.addEventListener("input", formatText)
input_container_styles.addEventListener("input", formatText)
input_header_styles.addEventListener("input", formatText)
input_entry_styles.addEventListener("input", formatText)