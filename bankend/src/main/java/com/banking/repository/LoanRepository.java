package com.banking.repository;

import com.banking.model.*;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface LoanRepository extends JpaRepository<Loan, Long> {

    List<Loan> findByUser(User user);

    List<Loan> findByStatus(LoanStatus status);

    List<Loan> findByUserAndStatus(User user, LoanStatus status);
}