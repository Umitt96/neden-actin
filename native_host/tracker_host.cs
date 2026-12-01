using System;
using System.Diagnostics;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;

namespace NedenActin
{
    class Program
    {
        [DllImport("user32.dll")]
        private static extern IntPtr GetForegroundWindow();

        [DllImport("user32.dll")]
        private static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);

        [DllImport("user32.dll", CharSet = CharSet.Unicode)]
        private static extern int GetWindowText(IntPtr hWnd, StringBuilder lpString, int nMaxCount);

        private static readonly string[] IgnoredProcesses = new string[]
        {
            "shellhost.exe", "shellexperiencehost.exe", "applicationframehost.exe",
            "searchhost.exe", "startmenuexperiencehost.exe", "lockapp.exe",
            "textinputhost.exe", "systemsettings.exe", "dwm.exe", "taskhostw.exe",
            "sihost.exe", "explorer.exe", "idle.exe"
        };

        private static Stream stdoutStream;
        private static Stream stdinStream;
        private static readonly object sendLock = new object();

        static void Main(string[] args)
        {
            stdoutStream = Console.OpenStandardOutput();
            stdinStream = Console.OpenStandardInput();

            // Arka planda stdin dinleyicisi: Chrome kapandığında veya bağlantıyı kestiğinde sessizce çık
            Thread stdinThread = new Thread(ReadStdinLoop);
            stdinThread.IsBackground = true;
            stdinThread.Start();

            // Ana döngü: Her 1000 ms'de bir öndeki pencereyi tespit edip Chrome'a bildir
            while (true)
            {
                try
                {
                    string currentApp = GetActiveProcessName();
                    string currentTitle = GetActiveWindowTitle();

                    SendJsonMessage(currentApp, currentTitle);
                }
                catch
                {
                    // Hatalarda çökme yapma, sessizce devam et
                }

                Thread.Sleep(1000);
            }
        }

        private static string GetActiveProcessName()
        {
            try
            {
                IntPtr hwnd = GetForegroundWindow();
                if (hwnd == IntPtr.Zero) return "";

                uint pid;
                GetWindowThreadProcessId(hwnd, out pid);
                if (pid == 0) return "";

                Process p = Process.GetProcessById((int)pid);
                string procName = p.ProcessName.ToLower() + ".exe";

                foreach (string ig in IgnoredProcesses)
                {
                    if (procName == ig) return "";
                }

                return p.ProcessName + ".exe";
            }
            catch
            {
                return "";
            }
        }

        private static string GetActiveWindowTitle()
        {
            try
            {
                IntPtr hwnd = GetForegroundWindow();
                if (hwnd == IntPtr.Zero) return "";

                StringBuilder sb = new StringBuilder(512);
                int len = GetWindowText(hwnd, sb, sb.Capacity);
                return len > 0 ? sb.ToString() : "";
            }
            catch
            {
                return "";
            }
        }

        private static void SendJsonMessage(string app, string title)
        {
            lock (sendLock)
            {
                // Chrome Native Messaging JSON formatı
                // Örnek: {"app":"Obsidian.exe","title":"Günlük Notlar - Obsidian"}
                string cleanApp = EscapeJson(app);
                string cleanTitle = EscapeJson(title);
                string json = string.Format("{{\"app\":\"{0}\",\"title\":\"{1}\"}}", cleanApp, cleanTitle);

                byte[] bytes = Encoding.UTF8.GetBytes(json);
                int length = bytes.Length;

                // 4 baytlık küçük endian uzunluk başlığı
                byte[] lenPrefix = BitConverter.GetBytes(length);

                stdoutStream.Write(lenPrefix, 0, 4);
                stdoutStream.Write(bytes, 0, length);
                stdoutStream.Flush();
            }
        }

        private static string EscapeJson(string s)
        {
            if (string.IsNullOrEmpty(s)) return "";
            StringBuilder sb = new StringBuilder(s.Length + 10);
            foreach (char c in s)
            {
                if (c == '\\') sb.Append("\\\\");
                else if (c == '"') sb.Append("\\\"");
                else if (c == '\r') sb.Append("\\r");
                else if (c == '\n') sb.Append("\\n");
                else if (c == '\t') sb.Append("\\t");
                else if (c < 32) sb.Append(' ');
                else sb.Append(c);
            }
            return sb.ToString();
        }

        private static void ReadStdinLoop()
        {
            byte[] lenBuffer = new byte[4];
            while (true)
            {
                try
                {
                    int bytesRead = 0;
                    while (bytesRead < 4)
                    {
                        int r = stdinStream.Read(lenBuffer, bytesRead, 4 - bytesRead);
                        if (r <= 0)
                        {
                            // Chrome stdin'i kapattı (tarayıcı kapandı veya eklenti devreden çıktı)
                            Environment.Exit(0);
                            return;
                        }
                        bytesRead += r;
                    }

                    int msgLength = BitConverter.ToInt32(lenBuffer, 0);
                    if (msgLength <= 0 || msgLength > 1024 * 1024)
                    {
                        Environment.Exit(0);
                        return;
                    }

                    byte[] msgBuffer = new byte[msgLength];
                    bytesRead = 0;
                    while (bytesRead < msgLength)
                    {
                        int r = stdinStream.Read(msgBuffer, bytesRead, msgLength - bytesRead);
                        if (r <= 0)
                        {
                            Environment.Exit(0);
                            return;
                        }
                        bytesRead += r;
                    }

                    // Chrome'dan gelen mesajı aldık (örn: ping veya talep)
                    // Anında mevcut pencereyi cevap olarak gönder
                    string app = GetActiveProcessName();
                    string title = GetActiveWindowTitle();
                    SendJsonMessage(app, title);
                }
                catch
                {
                    Environment.Exit(0);
                    return;
                }
            }
        }
    }
}
