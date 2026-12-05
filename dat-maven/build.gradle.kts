import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import java.net.HttpURLConnection
import java.net.URI
import java.util.*

plugins {
    id("org.jetbrains.kotlin.jvm") version "2.5.0"
	id("org.ec4j.editorconfig") version "0.1.0"
	id("idea")
	signing
	`maven-publish`
}

val datGroupId = "me.saro"
val datArtifactId = "dat"
val datVersion = "4.8.0"

group = datGroupId
version = datVersion

repositories {
	mavenCentral()
}

dependencies {
    implementation("org.bouncycastle:bcprov-jdk18on:1.87")
    implementation("org.slf4j:slf4j-api:2.0.20")

	testImplementation("org.junit.jupiter:junit-jupiter:6.1.3")
	testRuntimeOnly("org.junit.platform:junit-platform-launcher:6.1.3")
    testImplementation("ch.qos.logback:logback-classic:1.6.8")
}

java {
    withJavadocJar()
    withSourcesJar()
}

tasks.withType<Test> {
	useJUnitPlatform {
        excludeTags("benchmark")
    }
	testLogging {
        events("passed", "skipped", "failed", "standardOut", "standardError")
		showStandardStreams = true
	}
    jvmArgs("-XX:+TieredCompilation")
}

tasks.withType<Javadoc>().configureEach {
	options {
		this as StandardJavadocDocletOptions
		addBooleanOption("Xdoclint:none", true)
	}
}

configure<JavaPluginExtension> {
	sourceCompatibility = JavaVersion.VERSION_17
	targetCompatibility = JavaVersion.VERSION_17
}

kotlin {
    compilerOptions {
        jvmTarget.set(JvmTarget.JVM_17)
    }
}

java {
    toolchain {
        languageVersion.set(JavaLanguageVersion.of(17))
    }
}


publishing {
    publications {
        create<MavenPublication>("maven") {

            groupId = datGroupId
            artifactId = datArtifactId
            version = datVersion

            from(components["java"])

            repositories {
                maven {
                    credentials {
                        try {
                            username = project.property("sonatype.username").toString()
                            password = project.property("sonatype.password").toString()
                        } catch (e: Exception) {
                            println("warn: " + e.message)
                        }
                    }
                    name = "ossrh-staging-api"
                    url = uri("https://ossrh-staging-api.central.sonatype.com/service/local/staging/deploy/maven2/")
                }
            }

            pom {
                name.set("SARO DAT")
                description.set("DAT - Distributed Access Token (dat, distributed, access, token, web session)")
                url.set("https://dat.saro.me")

                properties.set(mapOf(
                    "keywords" to "dat, distributed, access, token, web_session"
                ))

                licenses {
                    license {
                        name.set("The Apache License, Version 2.0")
                        url.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
                    }
                }
                developers {
                    developer {
                        name.set("PARK Yong Seo")
                        email.set("j@saro.me")
                    }
                }
                scm {
                    connection.set("scm:git:git://github.com/saro-lab/dat.git")
                    developerConnection.set("scm:git:git@github.com:saro-lab/dat.git")
                    url.set("https://github.com/saro-lab/dat")
                }
            }
        }
    }
}

tasks.named("publish").configure {
    doLast {
        println("Ready, upload to Central Portal")
        val username = project.property("sonatype.username").toString()
        val password = project.property("sonatype.password").toString()
        val url = URI.create("https://ossrh-staging-api.central.sonatype.com/manual/upload/defaultRepository/$datGroupId?publishing_type=automatic")
        val connection = url.toURL().openConnection() as HttpURLConnection
        try {
            connection.requestMethod = "POST"
            val token = Base64.getEncoder().encodeToString("$username:$password".toByteArray())
            connection.setRequestProperty("Authorization", "Bearer $token")
            val status = connection.responseCode
            if (status !in 200..299) {
                val detail = connection.errorStream?.bufferedReader()?.use { it.readText() }
                throw GradleException("Central Portal returned HTTP $status: ${detail ?: connection.responseMessage}")
            }
            println("Successfully uploaded to Central Portal")
        } finally {
            connection.disconnect()
        }
    }
}

signing {
    sign(publishing.publications["maven"])
}
