package com.example.lab13.repository;


import org.springframework.data.jpa.repository.JpaRepository;

public interface PersonRepository extends JpaRepository<com.example.lab13.entity.Person, Integer> {
}