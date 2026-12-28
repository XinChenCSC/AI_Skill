import SwiftUI
import UIKit
import CoreHaptics

@main
struct PebbleApp: App {
    var body: some Scene { WindowGroup { Pebble() } }
}

struct Pebble: View {
    @AppStorage("privateLog10") private var history = ""
    @Environment(\.scenePhase) private var phase
    @State private var context = "饭后"
    @State private var practice = true
    @State private var tactile = true
    @State private var arm = ""
    @State private var slot = 2
    @State private var steps = 0
    @State private var start = Date()
    @State private var ended: Int?
    @State private var showLog = false
    private let capable = CHHapticEngine.capabilitiesForHardware().supportsHaptics
    private let ink = Color(red: 0.08, green: 0.28, blue: 0.25)

    var body: some View {
        VStack(spacing: 22) {
            Text("一小会儿").font(.largeTitle.bold())
            Text(context).foregroundStyle(.secondary)
            Spacer()
            if arm.isEmpty {
                Picker("场景", selection: $context) {
                    ForEach(["饭后","清晨","等候","其他"], id: \.self) { Text($0) }
                }.pickerStyle(.segmented)
                Toggle("演练 · 不记录", isOn: $practice)
                Toggle("允许轻触反馈", isOn: $tactile).disabled(!capable)
                if !capable { Text("此设备仅比较静默拨珠和文字") }
                Button("开始") {
                    arm = (capable && tactile ? ["A","B","C"] : ["A","C"]).randomElement() ?? "C"
                    start = Date()
                    steps = 0
                    slot = 2
                }.buttonStyle(.borderedProminent)
                Button("查看本机记录") { showLog = true }
            } else if ended == nil {
                Text("停一会儿，想结束时就放下手机。")
                if arm == "C" {
                    Text("这一刻不用做任何事。").frame(height: 100)
                } else {
                    GeometryReader { geo in
                        let w = geo.size.width / 5
                        ZStack(alignment: .leading) {
                            Capsule().fill(ink.opacity(0.09))
                            HStack(spacing: 0) {
                                ForEach(0..<5) { _ in
                                    Circle().fill(ink.opacity(0.25)).frame(width: 8).frame(width: w)
                                }
                            }
                            Circle().fill(ink.gradient).frame(width: w * 0.86, height: w * 0.86)
                                .offset(x: (CGFloat(slot) + 0.07) * w)
                        }.frame(height: 86).contentShape(Rectangle())
                        .gesture(DragGesture(minimumDistance: 0).onChanged { value in
                            guard w > 0 else { return }
                            let n = min(4, max(0, Int(value.location.x / w)))
                            if n != slot {
                                slot = n
                                steps += 1
                                if arm == "B" { UIImpactFeedbackGenerator(style: .light).impactOccurred() }
                            }
                        })
                    }.frame(maxWidth: 360).frame(height: 100)
                }
                Button("结束") { ended = elapsed }.buttonStyle(.borderedProminent)
                Button("直接退出") { finish("退出") }
            } else {
                Text("和刚才比，现在想抽的感觉如何？")
                ForEach(["减轻","一样","更强","不舒服","跳过"], id: \.self) { answer in
                    Button(answer) { finish(answer) }.buttonStyle(.bordered)
                }
            }
        }.padding(26).tint(ink).foregroundStyle(ink)
        .background(Color(red: 0.96, green: 0.96, blue: 0.91).ignoresSafeArea())
        .onChange(of: phase) { state in
            if state == .background && !arm.isEmpty { finish("切后台") }
        }
        .sheet(isPresented: $showLog) {
            VStack {
                Button("关闭") { showLog = false }
                Text("本地日期 / 场景 / 可分组 / 组 / 秒 / 变位 / 反馈")
                ScrollView { Text(history).font(.caption.monospaced()) }
                Button("清空本机记录", role: .destructive) { history = "" }
            }.padding()
        }
    }

    private var elapsed: Int { max(0, Int(Date().timeIntervalSince(start))) }
    private func finish(_ answer: String) {
        guard !arm.isEmpty else { return }
        if !practice {
            let date = start.formatted(date: .numeric, time: .omitted)
            let pool = capable && tactile ? "ABC" : "AC"
            history += "\(date) / \(context) / \(pool) / \(arm) / \(ended ?? elapsed) / \(steps) / \(answer)\n"
        }
        arm = ""
        ended = nil
    }
}
