package com.banking.controller;

import com.banking.dto.*;
import com.banking.service.LoanService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/loans")
@RequiredArgsConstructor
@Tag(name = "Loans", description = "Loan Application and Management APIs")
public class LoanController {

    private final LoanService loanService;

    // CUSTOMER - Apply Loan
    @PostMapping("/apply")
    @PreAuthorize("hasRole('CUSTOMER')")
    @Operation(summary = "Apply for loan",
            description = "Customer applies for loan")
    public ResponseEntity<LoanResponse> applyLoan(
            @Valid @RequestBody LoanRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(
                loanService.applyLoan(request, userDetails.getUsername()));
    }

    // CUSTOMER - My Loans
    @GetMapping("/my-loans")
    @PreAuthorize("hasRole('CUSTOMER')")
    @Operation(summary = "Get my loans",
            description = "Customer views their loans")
    public ResponseEntity<List<LoanResponse>> getMyLoans(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(
                loanService.getMyLoans(userDetails.getUsername()));
    }

    // ADMIN - All Loans
    @GetMapping("/all")
    @PreAuthorize("hasRole('BANK_ADMIN')")
    @Operation(summary = "Get all loans - Admin only",
            description = "Only admin can view all loans")
    public ResponseEntity<List<LoanResponse>> getAllLoans() {
        return ResponseEntity.ok(loanService.getAllLoans());
    }

    // ADMIN - Approve Loan
    @PutMapping("/approve/{loanId}")
    @PreAuthorize("hasRole('BANK_ADMIN')")
    @Operation(summary = "Approve loan - Admin only",
            description = "Only admin can approve loans")
    public ResponseEntity<LoanResponse> approveLoan(
            @PathVariable Long loanId,
            @RequestParam String accountNumber) {
        return ResponseEntity.ok(
                loanService.approveLoan(loanId, accountNumber));
    }

    // ADMIN - Reject Loan
    @PutMapping("/reject/{loanId}")
    @PreAuthorize("hasRole('BANK_ADMIN')")
    @Operation(summary = "Reject loan - Admin only",
            description = "Only admin can reject loans")
    public ResponseEntity<LoanResponse> rejectLoan(
            @PathVariable Long loanId) {
        return ResponseEntity.ok(loanService.rejectLoan(loanId));
    }
}