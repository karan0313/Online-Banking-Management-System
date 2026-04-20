package com.banking.controller;

import com.banking.dto.*;
import com.banking.service.AccountService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/accounts")
@RequiredArgsConstructor
@Tag(name = "Account", description = "Bank Account Management APIs")
public class AccountController {

    private final AccountService accountService;

    @PostMapping("/create")
    @Operation(summary = "Create bank account",
            description = "Create new savings or current account")
    public ResponseEntity<AccountResponse> createAccount(
            @Valid @RequestBody AccountRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(
                accountService.createAccount(request, userDetails.getUsername()));
    }

    @GetMapping("/my-accounts")
    @Operation(summary = "Get my accounts",
            description = "Get all accounts of logged in user")
    public ResponseEntity<List<AccountResponse>> getMyAccounts(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(
                accountService.getMyAccounts(userDetails.getUsername()));
    }

    @GetMapping("/{accountNumber}")
    @Operation(summary = "Get account by number",
            description = "Get account details by account number")
    public ResponseEntity<AccountResponse> getAccount(
            @PathVariable String accountNumber) {
        return ResponseEntity.ok(
                accountService.getAccountByNumber(accountNumber));
    }
}