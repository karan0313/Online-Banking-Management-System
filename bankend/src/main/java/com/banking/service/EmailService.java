package com.banking.service;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    // Send Generic Email
    public void sendEmail(String to, String subject, String body) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true);
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(body, true); // true = HTML content
            mailSender.send(message);
        } catch (MessagingException e) {
            throw new RuntimeException("Failed to send email: " + e.getMessage());
        }
    }

    // Welcome Email after Register
    public void sendWelcomeEmail(String to, String name) {
        String subject = "Welcome to BankingApp!";
        String body = """
                <h2>Welcome, %s! 🎉</h2>
                <p>Your account has been successfully created.</p>
                <p>You can now login and start banking with us.</p>
                <br/>
                <p>Thank you for choosing <b>BankingApp</b>!</p>
                """.formatted(name);
        sendEmail(to, subject, body);
    }

    // Account Created Email
    public void sendAccountCreatedEmail(String to, String name,
                                        String accountNumber,
                                        String accountType) {
        String subject = "Bank Account Created Successfully!";
        String body = """
                <h2>Hello, %s!</h2>
                <p>Your bank account has been created successfully.</p>
                <table border="1" cellpadding="8">
                    <tr>
                        <td><b>Account Number</b></td>
                        <td>%s</td>
                    </tr>
                    <tr>
                        <td><b>Account Type</b></td>
                        <td>%s</td>
                    </tr>
                    <tr>
                        <td><b>Initial Balance</b></td>
                        <td>₹0.00</td>
                    </tr>
                </table>
                <br/>
                <p>Please keep your account number safe.</p>
                """.formatted(name, accountNumber, accountType);
        sendEmail(to, subject, body);
    }

    // Fund Transfer Email
    public void sendTransferEmail(String to, String name,
                                  String fromAccount, String toAccount,
                                  String amount, String transactionId) {
        String subject = "Fund Transfer Successful!";
        String body = """
                <h2>Hello, %s!</h2>
                <p>Your fund transfer was successful.</p>
                <table border="1" cellpadding="8">
                    <tr>
                        <td><b>Transaction ID</b></td>
                        <td>%s</td>
                    </tr>
                    <tr>
                        <td><b>From Account</b></td>
                        <td>%s</td>
                    </tr>
                    <tr>
                        <td><b>To Account</b></td>
                        <td>%s</td>
                    </tr>
                    <tr>
                        <td><b>Amount</b></td>
                        <td>₹%s</td>
                    </tr>
                </table>
                <br/>
                <p>If you did not initiate this transfer,
                please contact us immediately.</p>
                """.formatted(name, transactionId,
                fromAccount, toAccount, amount);
        sendEmail(to, subject, body);
    }

    // Loan Application Email
    public void sendLoanAppliedEmail(String to, String name,
                                     String loanType, String amount) {
        String subject = "Loan Application Received!";
        String body = """
                <h2>Hello, %s!</h2>
                <p>We have received your loan application.</p>
                <table border="1" cellpadding="8">
                    <tr>
                        <td><b>Loan Type</b></td>
                        <td>%s</td>
                    </tr>
                    <tr>
                        <td><b>Amount Requested</b></td>
                        <td>₹%s</td>
                    </tr>
                    <tr>
                        <td><b>Status</b></td>
                        <td>UNDER REVIEW</td>
                    </tr>
                </table>
                <br/>
                <p>Our team will review your application
                and update you shortly.</p>
                """.formatted(name, loanType, amount);
        sendEmail(to, subject, body);
    }

    // Loan Approved Email
    public void sendLoanApprovedEmail(String to, String name,
                                      String loanType, String amount,
                                      String emi) {
        String subject = "🎉 Loan Approved!";
        String body = """
                <h2>Congratulations, %s!</h2>
                <p>Your loan has been approved!</p>
                <table border="1" cellpadding="8">
                    <tr>
                        <td><b>Loan Type</b></td>
                        <td>%s</td>
                    </tr>
                    <tr>
                        <td><b>Loan Amount</b></td>
                        <td>₹%s</td>
                    </tr>
                    <tr>
                        <td><b>Monthly EMI</b></td>
                        <td>₹%s</td>
                    </tr>
                    <tr>
                        <td><b>Status</b></td>
                        <td>ACTIVE</td>
                    </tr>
                </table>
                <br/>
                <p>The loan amount has been credited
                to your account.</p>
                """.formatted(name, loanType, amount, emi);
        sendEmail(to, subject, body);
    }
}