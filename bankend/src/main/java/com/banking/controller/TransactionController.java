package com.banking.controller;

import com.banking.dto.*;
import com.banking.service.TransactionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
@Tag(name = "Transactions", description = "Fund Transfer and History APIs")
public class TransactionController {

    private final TransactionService transactionService;

    @PostMapping("/transfer")
    @Operation(summary = "Fund transfer",
            description = "Transfer money between accounts")
    public ResponseEntity<TransactionResponse> transfer(
            @Valid @RequestBody FundTransferRequest request) {
        return ResponseEntity.ok(
                transactionService.fundTransfer(request));
    }

    @GetMapping("/history/{accountNumber}")
    @Operation(summary = "Transaction history",
            description = "Get all transactions for an account")
    public ResponseEntity<List<TransactionResponse>> history(
            @PathVariable String accountNumber) {
        return ResponseEntity.ok(
                transactionService.getTransactionHistory(accountNumber));
    }
}