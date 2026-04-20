package com.banking.service;

import com.banking.dto.*;
import com.banking.exception.InsufficientBalanceException;
import com.banking.exception.ResourceNotFoundException;
import com.banking.model.*;
import com.banking.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final AccountRepository accountRepository;
    private final EmailService emailService;
    private final UserRepository userRepository;


    // Fund Transfer
    @Transactional
    public TransactionResponse fundTransfer(FundTransferRequest request) {

        // Validate same account
        if (request.getFromAccountNumber()
                .equals(request.getToAccountNumber())) {
            throw new RuntimeException(
                    "Cannot transfer to the same account!");
        }

        // Get accounts
        Account fromAccount = accountRepository
                .findByAccountNumber(request.getFromAccountNumber())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Sender account not found!"));

        Account toAccount = accountRepository
                .findByAccountNumber(request.getToAccountNumber())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Receiver account not found!"));

        // Check balance
        if (fromAccount.getBalance()
                .compareTo(request.getAmount()) < 0) {
            throw new InsufficientBalanceException("Insufficient balance!");
        }

        // Check account status
        if (fromAccount.getStatus() != AccountStatus.ACTIVE) {
            throw new RuntimeException("Sender account is not active!");
        }
        if (toAccount.getStatus() != AccountStatus.ACTIVE) {
            throw new RuntimeException("Receiver account is not active!");
        }

        // Deduct from sender
        fromAccount.setBalance(
                fromAccount.getBalance().subtract(request.getAmount()));

        // Add to receiver
        toAccount.setBalance(
                toAccount.getBalance().add(request.getAmount()));

        accountRepository.save(fromAccount);
        accountRepository.save(toAccount);

        // Save transaction
        Transaction transaction = Transaction.builder()
                .transactionId(UUID.randomUUID().toString())
                .fromAccountNumber(request.getFromAccountNumber())
                .toAccountNumber(request.getToAccountNumber())
                .amount(request.getAmount())
                .type(TransactionType.TRANSFER)
                .status(TransactionStatus.SUCCESS)
                .description(request.getDescription())
                .build();

        transactionRepository.save(transaction);
        User sender = accountRepository
                .findByAccountNumber(request.getFromAccountNumber())
                .get().getUser();

        emailService.sendTransferEmail(
                sender.getEmail(),
                sender.getFullName(),
                request.getFromAccountNumber(),
                request.getToAccountNumber(),
                request.getAmount().toString(),
                transaction.getTransactionId()
        );

        return mapToResponse(transaction);
    }

    // Get Transaction History
    public List<TransactionResponse> getTransactionHistory(
            String accountNumber) {

        return transactionRepository
                .findByFromAccountNumberOrToAccountNumberOrderByCreatedAtDesc(
                        accountNumber, accountNumber)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Map to Response
    private TransactionResponse mapToResponse(Transaction t) {
        return TransactionResponse.builder()
                .id(t.getId())
                .transactionId(t.getTransactionId())
                .fromAccountNumber(t.getFromAccountNumber())
                .toAccountNumber(t.getToAccountNumber())
                .amount(t.getAmount())
                .type(t.getType())
                .status(t.getStatus())
                .description(t.getDescription())
                .createdAt(t.getCreatedAt())
                .build();
    }
}