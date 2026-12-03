using System;
using System.IO;
using System.Linq;
using OpenUtau.Core.Format;
using Xunit;

namespace OpenUtau.Test {
    public class ProjectFormatDetectionTest {
        [Theory]
        [InlineData(".ustx", "ustx_version: \"0.10\"", ProjectFormats.Ustx)]
        [InlineData(".USTX", "ustx_version: \"0.10\"", ProjectFormats.Ustx)]
        [InlineData(".ustx", "  ustx_version: just a lyric", ProjectFormats.Unknown)]
        [InlineData(".ustx", "bpm: 100", ProjectFormats.Unknown)]
        public void DetectsVersionAfterLongComment(string extension, string tail, ProjectFormats expected) {
            var path = Path.Combine(Path.GetTempPath(), Guid.NewGuid() + extension);
            try {
                File.WriteAllText(path, "name: Light Through the Rain\ncomment: |-\n"
                    + string.Concat(Enumerable.Repeat("  A line of song lyrics\n", 60)) + tail + "\n");
                Assert.Equal(expected, Formats.DetectProjectFormat(path));
            } finally {
                File.Delete(path);
            }
        }
    }
}
