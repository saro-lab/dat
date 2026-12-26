cmake_minimum_required(VERSION 3.15)
project(dat C)

set(CMAKE_C_STANDARD 11)

add_library(dat
        src/dat_certificate.c
        src/dat_cms_manager.c
        src/dat_crypto.c
        src/dat_dat.c
        src/dat_error.c
        src/dat_manager.c
        src/dat_signature.c
        src/dat_util.c
)

if (MSVC)
    add_compile_options(/utf-8)
elseif (WIN32)
    add_compile_options(-fexec-charset=utf-8)
endif()

find_package(OpenSSL 3.0 REQUIRED)
find_package(Threads REQUIRED)

find_package(PThreads4W QUIET)
if(PThreads4W_FOUND)
    set(DAT_PTHREAD_LIB PThreads4W::PThreads4W)
else()
    set(DAT_PTHREAD_LIB Threads::Threads)
endif()

find_package(CURL QUIET)

target_include_directories(dat PUBLIC
        $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/include>
        $<BUILD_INTERFACE:${CMAKE_CURRENT_SOURCE_DIR}/src>
        $<INSTALL_INTERFACE:include>
)
target_link_libraries(dat PRIVATE OpenSSL::Crypto ${DAT_PTHREAD_LIB})

if (CURL_FOUND)
    target_compile_definitions(dat PRIVATE DAT_CMS_CURL)
    target_link_libraries(dat PRIVATE CURL::libcurl)
    message(STATUS "dat: CMS manager HTTP support enabled (libcurl found)")
else()
    message(STATUS "dat: CMS manager HTTP support disabled (libcurl not found)")
endif()

include(GNUInstallDirs)
include(CMakePackageConfigHelpers)

install(TARGETS dat
        EXPORT dat-targets
        ARCHIVE DESTINATION ${CMAKE_INSTALL_LIBDIR}
        LIBRARY DESTINATION ${CMAKE_INSTALL_LIBDIR}
        RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR}
)
install(DIRECTORY include/ DESTINATION ${CMAKE_INSTALL_INCLUDEDIR})
install(EXPORT dat-targets DESTINATION ${CMAKE_INSTALL_DATADIR}/dat)

if(CURL_FOUND)
    set(DAT_HAS_CURL 1)
else()
    set(DAT_HAS_CURL 0)
endif()

configure_package_config_file(
        ${CMAKE_CURRENT_SOURCE_DIR}/cmake/dat-config.cmake.in
        ${CMAKE_CURRENT_BINARY_DIR}/dat-config.cmake
        INSTALL_DESTINATION ${CMAKE_INSTALL_DATADIR}/dat
)
install(FILES ${CMAKE_CURRENT_BINARY_DIR}/dat-config.cmake
        DESTINATION ${CMAKE_INSTALL_DATADIR}/dat)

include(CTest)
if (NOT BUILD_TESTING)
    return()
endif()
file(GLOB_RECURSE TEST_SOURCES CONFIGURE_DEPENDS tests/*.c)

foreach(test_source ${TEST_SOURCES})
    get_filename_component(test_name ${test_source} NAME_WE)

    add_executable(${test_name} ${test_source})
    if (MSVC)
        target_compile_options(${test_name} PRIVATE /UNDEBUG)
    else()
        target_compile_options(${test_name} PRIVATE -UNDEBUG)
    endif()
    target_link_libraries(${test_name} PRIVATE dat OpenSSL::Crypto ${DAT_PTHREAD_LIB})

    if (CURL_FOUND)
        target_compile_definitions(${test_name} PRIVATE DAT_CMS_CURL)
        target_link_libraries(${test_name} PRIVATE CURL::libcurl)
    endif()

    if (test_name STREQUAL "cms_fixture_test")
        target_compile_definitions(${test_name} PRIVATE
                DAT_CMS_FIXTURE_PATH="${CMAKE_CURRENT_SOURCE_DIR}/tests/fixtures/cms_v1_state_transitions.json")
    endif()

    add_test(NAME ${test_name} COMMAND ${test_name})
    if (test_name STREQUAL "example_cms_manager_test" OR test_name STREQUAL "manager_example_test")
        set_tests_properties(${test_name} PROPERTIES SKIP_RETURN_CODE 77)
    elseif (test_name MATCHES "^bench_")
        set_tests_properties(${test_name} PROPERTIES LABELS benchmark)
    endif()
endforeach()
