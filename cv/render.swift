// Renders cv/cv.html to public/Rui-Pinho-CV.pdf. Run from the project root: swift cv/render.swift
import WebKit
import PDFKit

let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
let page = CGSize(width: 595, height: 842)

class Renderer: NSObject, WKNavigationDelegate {
    let view = WKWebView(frame: CGRect(origin: .zero, size: CGSize(width: 595, height: 1684)))
    let output = PDFDocument()
    func start() {
        view.navigationDelegate = self
        view.loadFileURL(root.appendingPathComponent("cv/cv.html"), allowingReadAccessTo: root)
    }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) { self.render(0) }
    }
    func render(_ index: Int) {
        if index == 2 {
            output.documentAttributes = [PDFDocumentAttribute.titleAttribute: "Rui Pinho - Senior Technical Project Manager", PDFDocumentAttribute.authorAttribute: "Rui Pinho"]
            print(output.write(to: root.appendingPathComponent("public/Rui-Pinho-CV.pdf")) ? "written" : "failed")
            exit(0)
        }
        let config = WKPDFConfiguration()
        config.rect = CGRect(origin: CGPoint(x: 0, y: CGFloat(index) * page.height), size: page)
        view.createPDF(configuration: config) { result in
            switch result {
            case .success(let data): self.output.insert(PDFDocument(data: data)!.page(at: 0)!, at: index); self.render(index + 1)
            case .failure(let error): print(error); exit(1)
            }
        }
    }
}
let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let renderer = Renderer()
renderer.start()
DispatchQueue.main.asyncAfter(deadline: .now() + 30) { print("timeout"); exit(1) }
app.run()
