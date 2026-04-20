package com.banking.dto;

import com.banking.model.AccountStatus;
import com.banking.model.AccountType;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class AccountResponse {
    private Long id;
    private String accountNumber;
    private AccountType accountType;
    private BigDecimal balance;
    private AccountStatus status;
    private String ownerName;
    private LocalDateTime createdAt;
}