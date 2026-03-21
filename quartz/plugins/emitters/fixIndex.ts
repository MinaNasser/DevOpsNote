// import { QuartzEmitterPlugin } from "../types"
// import { join } from "path"
// import fs from "fs/promises"

// export const FixIndex: QuartzEmitterPlugin = () => ({
//   name: "FixIndex",
//   async emit({ argv }) {
//     const indexPath = join(argv.output, "Index.html")
//     const targetPath = join(argv.output, "index.html")

//     // إعادة تسمية Index.html إلى index.html
//     try {
//       await fs.rename(indexPath, targetPath)
//       console.log(`✅ Renamed: Index.html → index.html`)
//     } catch (error: any) {
//       if (error.code !== "ENOENT") {
//         console.error(`⚠️  Could not rename Index.html: ${error.message}`)
//       }
//     }

//     // حذف index.xml لمنع التعارض
//     const xmlPath = join(argv.output, "index.xml")
//     try {
//       await fs.unlink(xmlPath)
//       console.log(`🗑️  Removed: index.xml`)
//     } catch (error: any) {
//       if (error.code !== "ENOENT") {
//         console.error(`⚠️  Could not remove index.xml: ${error.message}`)
//       }
//     }

//     return []
//   },
// })
