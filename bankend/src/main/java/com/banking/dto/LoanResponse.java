package com.banking.dto;

import com.banking.model.LoanStatus;
import com.banking.model.LoanType;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class LoanResponse {
    private Long id;
    private String applicantName;
    private LoanType loanType;
    private BigDecimal loanAmount;
    private Integer tenureMonths;
    private Double interestRate;
    private BigDecimal emiAmount;
    private BigDecimal remainingAmount;
    private LoanStatus status;
    private String purpose;
    private LocalDateTime appliedAt;
    private LocalDateTime approvedAt;
}