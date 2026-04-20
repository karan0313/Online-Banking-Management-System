package com.banking.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "loans")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Loan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    private LoanType loanType;

    private BigDecimal loanAmount;

    private Integer tenureMonths;

    private Double interestRate;

    private BigDecimal emiAmount;

    private BigDecimal remainingAmount;

    @Enumerated(EnumType.STRING)
    private LoanStatus status;

    private String purpose;

    private LocalDateTime appliedAt;

    private LocalDateTime approvedAt;

    @PrePersist
    public void prePersist() {
        appliedAt = LocalDateTime.now();
        if (status == null) status = LoanStatus.APPLIED;
    }
}