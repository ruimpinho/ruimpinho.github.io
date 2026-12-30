// Renders cv/share.html to public/share.png. Run from the project root: swift cv/share.swift
import WebKit

let root = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
class Renderer: NSObject, WKNavigationDelegate {
    let view = WKWebView(frame: CGRect(x: 0, y: 0, width: 1200, height: 630))
    func start() {
        view.navigationDelegate = self
        view.loadFileURL(root.appendingPathComponent("cv/share.html"), allowingReadAccessTo: root)
    }
    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) {
            self.view.takeSnapshot(with: nil) { image, error in
                guard let image = image else { print(error as Any); exit(1) }
                let bitmap = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: 1200, pixelsHigh: 630, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
                NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: bitmap)
                image.draw(in: NSRect(x: 0, y: 0, width: 1200, height: 630))
                NSGraphicsContext.current?.flushGraphics()
                try! bitmap.representation(using: .png, properties: [:])!.write(to: root.appendingPathComponent("public/share.png"))
                print("written"); exit(0)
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
