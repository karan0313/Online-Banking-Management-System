package com.banking.service;

import com.banking.dto.*;
import com.banking.exception.ResourceNotFoundException;
import com.banking.model.*;
import com.banking.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AccountService {

    private final AccountRepository accountRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;


    // Create Account
    public AccountResponse createAccount(AccountRequest request, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found!"));

        Account account = Account.builder()
                .accountNumber(generateAccountNumber())
                .accountType(request.getAccountType())
                .balance(BigDecimal.ZERO)
                .status(AccountStatus.ACTIVE)
                .user(user)
                .build();

        accountRepository.save(account);
        emailService.sendAccountCreatedEmail(
                user.getEmail(),
                user.getFullName(),
                account.getAccountNumber(),
                account.getAccountType().name()
        );

        return mapToResponse(account);
    }

    // Get All Accounts of User
    public List<AccountResponse> getMyAccounts(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found!"));

        return accountRepository.findByUser(user)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Get Account by Account Number
    public AccountResponse getAccountByNumber(String accountNumber) {

        Account account = accountRepository
                .findByAccountNumber(accountNumber)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Account not found!"));

        return mapToResponse(account);
    }

    // Generate Unique Account Number
    private String generateAccountNumber() {
        String accNo;
        do {
            accNo = "BNK" + (1000000000L + new Random().nextLong(9000000000L));
        } while (accountRepository.existsByAccountNumber(accNo));
        return accNo;
    }

    // Map Entity to Response
    private AccountResponse mapToResponse(Account account) {
        return AccountResponse.builder()
                .id(account.getId())
                .accountNumber(account.getAccountNumber())
                .accountType(account.getAccountType())
                .balance(account.getBalance())
                .status(account.getStatus())
                .ownerName(account.getUser().getFullName())
                .createdAt(account.getCreatedAt())
                .build();
    }
}