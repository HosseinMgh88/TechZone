
namespace ProjectAPI.Services;

using Resend;

public class EmailService
{
    private readonly IResend _resend;
    private readonly ILogger<EmailService> _logger;

    public EmailService(
        IResend resend,
        ILogger<EmailService> logger)
    {
        _resend = resend;
        _logger = logger;
    }

    public async Task SendEmailAsync(
        string email,
        string subject,
        string htmlContent)
    {
        var message = new EmailMessage
        {
            From = "TechZone <onboarding@resend.dev>",
            Subject = subject,
            HtmlBody = htmlContent
        };

        message.To.Add(email);

        var response = await _resend.EmailSendAsync(message);

        _logger.LogInformation(
            "Resend email request completed for recipient {Email}.",
            email);
    }
}
