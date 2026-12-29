cmake_minimum_required(VERSION 3.20)

project(mitq_backend VERSION 1.0.0 LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

find_package(OpenSSL REQUIRED)

add_executable(mitq_backend src/main.cpp)

target_include_directories(mitq_backend PRIVATE ${CMAKE_CURRENT_SOURCE_DIR}/third_party)
target_compile_definitions(mitq_backend PRIVATE CPPHTTPLIB_OPENSSL_SUPPORT)
target_link_libraries(mitq_backend PRIVATE OpenSSL::SSL OpenSSL::Crypto)

if (WIN32)
  target_link_libraries(mitq_backend PRIVATE ws2_32 crypt32)
endif()

