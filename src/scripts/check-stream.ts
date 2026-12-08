import path from "node:path"
import { writeFile, unlink } from "node:fs/promises"
import { createReadStream } from "node:fs"
import { createInterface } from "node:readline"

async function main() {
    //Dùng path.join(process.cwd(), 'sample.txt') để xác định đường dẫn file.
    const pathFile = path.join(process.cwd(), "sample.txt")
    console.log(`file`, pathFile)

    //Dùng writeFile từ node:fs/promises để tạo file sample.txt chứa 10.000 dòng (mỗi dòng có nội dung bất kỳ, ví dụ Line 1, Line 2, ...).
    await writebigFile(pathFile)

    //Dùng createReadStream để đọc file sample.txt đã tạo.
    await countlines(pathFile)

    //xóa file
    await unlink(pathFile)

}

async function writebigFile(pathFile: string) {
    const contents = Array.from({ length: 10000 }, (v, k) => `This is sample content line ${k + 1}`)
    const content = contents.join("\n")
    await writeFile(pathFile, content, "utf-8")
    console.log(`write file done`, pathFile)
}

async function countlines(filePath: string) {
    const rl = createInterface({
        input: createReadStream(filePath, { encoding: "utf-8" }),
        crlfDelay: Infinity, // Xử lý đúng cả xuống dòng Windows (\r\n) và Linux/macOS (\n)
    })

    let lineCount = 0;
    for await (const line of rl) {
        lineCount++
        // Biến `line` là nội dung của từng dòng, chỉ chiếm RAM rất nhỏ
    }

    const heapUsedMB = (process.memoryUsage().heapUsed / 1024 / 41024).toFixed(2)
    console.log(`line count : ${lineCount} and heap used : ${heapUsedMB}MB`)

}

main()