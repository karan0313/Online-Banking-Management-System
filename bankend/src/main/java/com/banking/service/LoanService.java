package com.banking.service;

import com.banking.dto.*;
import com.banking.model.*;
import com.banking.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LoanService {

    private final LoanRepository loanRepository;
    private final UserRepository userRepository;
    private final AccountRepository accountRepository;
    private final EmailService emailService;

    // Apply for Loan
    public LoanResponse applyLoan(LoanRequest request, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));

        double interestRate = getInterestRate(request.getLoanType());
        BigDecimal emi = calculateEMI(
                request.getLoanAmount(),
                interestRate,
                request.getTenureMonths());

        Loan loan = Loan.builder()
                .user(user)
                .loanType(request.getLoanType())
                .loanAmount(request.getLoanAmount())
                .tenureMonths(request.getTenureMonths())
                .interestRate(interestRate)
                .emiAmount(emi)
                .remainingAmount(request.getLoanAmount())
                .status(LoanStatus.APPLIED)
                .purpose(request.getPurpose())
                .build();

        loanRepository.save(loan);
        emailService.sendLoanAppliedEmail(
                user.getEmail(),
                user.getFullName(),
                loan.getLoanType().name(),
                loan.getLoanAmount().toString()
        );
        return mapToResponse(loan);
    }

    // Get My Loans
    public List<LoanResponse> getMyLoans(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found!"));
        return loanRepository.findByUser(user)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Admin - Get All Loans
    public List<LoanResponse> getAllLoans() {
        return loanRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Admin - Approve Loan
    public LoanResponse approveLoan(Long loanId, String accountNumber) {

        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Loan not found!"));

        Account account = accountRepository
                .findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found!"));

        // Credit loan amount to account
        account.setBalance(account.getBalance().add(loan.getLoanAmount()));
        accountRepository.save(account);

        loan.setStatus(LoanStatus.ACTIVE);
        loan.setApprovedAt(LocalDateTime.now());
        loanRepository.save(loan);
        emailService.sendLoanApprovedEmail(
                loan.getUser().getEmail(),
                loan.getUser().getFullName(),
                loan.getLoanType().name(),
                loan.getLoanAmount().toString(),
                loan.getEmiAmount().toString()
        );

        return mapToResponse(loan);
    }

    // Admin - Reject Loan
    public LoanResponse rejectLoan(Long loanId) {
        Loan loan = loanRepository.findById(loanId)
                .orElseThrow(() -> new RuntimeException("Loan not found!"));
        loan.setStatus(LoanStatus.REJECTED);
        loanRepository.save(loan);
        return mapToResponse(loan);
    }

    // Calculate EMI
    private BigDecimal calculateEMI(BigDecimal principal,
                                    double annualRate,
                                    int tenureMonths) {
        double monthlyRate = annualRate / (12 * 100);
        double emi = (principal.doubleValue() * monthlyRate
                * Math.pow(1 + monthlyRate, tenureMonths))
                / (Math.pow(1 + monthlyRate, tenureMonths) - 1);
        return BigDecimal.valueOf(emi).setScale(2, RoundingMode.HALF_UP);
    }

    // Interest Rate by Loan Type
    private double getInterestRate(LoanType type) {
        return switch (type) {
            case PERSONAL  -> 12.5;
            case HOME      -> 8.5;
            case CAR       -> 9.5;
            case EDUCATION -> 7.5;
        };
    }

    // Map to Response
    private LoanResponse mapToResponse(Loan loan) {
        return LoanResponse.builder()
                .id(loan.getId())
                .applicantName(loan.getUser().getFullName())
                .loanType(loan.getLoanType())
                .loanAmount(loan.getLoanAmount())
                .tenureMonths(loan.getTenureMonths())
                .interestRate(loan.getInterestRate())
                .emiAmount(loan.getEmiAmount())
                .remainingAmount(loan.getRemainingAmount())
                .status(loan.getStatus())
                .purpose(loan.getPurpose())
                .appliedAt(loan.getAppliedAt())
                .approvedAt(loan.getApprovedAt())
                .build();
    }
}