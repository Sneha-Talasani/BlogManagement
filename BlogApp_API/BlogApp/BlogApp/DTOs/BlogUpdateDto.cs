using System.ComponentModel.DataAnnotations;

namespace BlogApp.DTOs
{
    public class BlogUpdateDto
    {
        [Required, StringLength(200)]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Content { get; set; } = string.Empty;

        [Required, StringLength(100)]
        public string Author { get; set; } = string.Empty;
    }
}
